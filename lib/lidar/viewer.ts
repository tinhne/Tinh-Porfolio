/**
 * LiDAR viewer: plain WebGL2, no libraries.
 *
 * public/lidar holds a made-up street scanned with the LiDAR simulator Tinh wrote:
 *   base + detail  many 32-beam sweeps stacked while the street stands still
 *   sweep          one single rotation from the sensor on the car, nothing added
 *   scene.json     the known size and position of every simulated road user, how far it is
 *                  from the sensor and how many points of that one rotation landed on it
 * The boxes are those known positions, not detections.
 *
 * A frame: points into a texture with depth, then a pass that darkens every pixel lying behind
 * its neighbours (eye-dome lighting, what makes a cloud read as solid), then boxes and rings,
 * drawn fainter where the cloud hides them.
 */

export type View = "scene" | "sweep" | "labels";
export type RoadUser = { t: string; x: number; z: number; yaw: number; l: number; w: number; h: number; n: number; d: number; ego?: 1 };
export type SceneMeta = {
  q: number; off: V3; origin: V3; sweeps: number; beams: number; sweepPoints: number; objects: RoadUser[];
};
/** A box with fewer points than this is flagged: too little to label or detect with confidence. */
export const MIN_POINTS = 5;

export const typeColor: Record<string, string> = { car: "#7c9dff", van: "#b79cff", motorbike: "#ffbe5c", pedestrian: "#ff7f9f" };
const OK = "#36d6c3", FEW = "#ff6b6b", BG = "#080c15";

export type ViewerOptions = {
  src?: string;
  view?: View;
  /** Load the second file as well (about four times the points). Leave off on phones. */
  detail?: boolean;
  /** No traffic, no turning beam, camera moves are cuts. */
  still?: boolean;
  maxDpr?: number;
  /** Labels are written into this element, which must cover the canvas. */
  tags?: HTMLElement;
  onReady?: (meta: SceneMeta) => void;
  onFail?: () => void;
  /** The road user in focus, or null. */
  onFocus?: (index: number | null) => void;
};

type V3 = [number, number, number];
type Cam = { x: number; y: number; z: number; yaw: number; pitch: number; dist: number };

const Z_FAR = 58; // traffic wraps between -Z_FAR and Z_FAR
const FOV = 40;
const MAX = 48; // objects

const HEAD = `#version 300 es
precision highp float; precision highp int;
uniform mat4 uView, uProj; uniform float uOff[${MAX}];
`;
const POINT_VS = `${HEAD}
layout(location=0) in vec3 aPos; layout(location=1) in uvec2 aTag;
uniform float uQ, uPx, uSize, uDpr, uDyn, uGhost, uBeam, uLabels, uReveal, uFogFar; uniform vec3 uOrigin, uSensor, uBg, uEnv[8], uType[${MAX}]; uniform int uHot; uniform bool uSweep;
out vec3 vC;
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
vec3 ramp(float y) {
  vec3 a = vec3(.125, .175, .31), b = vec3(.21, .33, .70), c = vec3(.40, .56, 1.0), d = vec3(.22, .82, .77), e = vec3(.86, 1.0, .96);
  return y < 1.2 ? mix(a, b, smoothstep(.1, 1.2, y)) : y < 4.5 ? mix(b, c, (y - 1.2) / 3.3) : y < 10. ? mix(c, d, (y - 4.5) / 5.5) : mix(d, e, clamp((y - 10.) / 8., 0., 1.));
}
void main() {
  vec3 p = aPos * uQ + uOrigin; int cls = int(aTag.x), obj = int(aTag.y); bool dyn = obj < ${MAX}; float show = 1.0, y = p.y;
  if (dyn) { p.z += uOff[obj]; show = uDyn * smoothstep(${Z_FAR}.0, 50.0, abs(p.z)); }
  float h = hash(float(gl_VertexID));
  vec3 tall = dyn ? vec3(.93, .95, 1.0) : ramp(y), kind = dyn ? uType[obj] : uEnv[cls];
  vec3 col = mix(tall, kind, uLabels);
  vec4 v = uView * vec4(p, 1.0); float z = -v.z, s = uSize;
  if (uSweep) {
    vec2 r = p.xz - uSensor.xz; float a = atan(r.x, r.y) / 6.2831853, age = fract(uBeam - a), m = length(r);
    col = dyn ? uType[obj] : mix(vec3(.45, .66, 1.0), vec3(.24, .36, .72), clamp(m / 42.0, 0., 1.)) * (cls == 0 ? .82 : 1.0);
    col *= .72 + .75 * exp(-age * 7.0); s = .08; show *= uReveal; v.z += .06;
  } else { col = mix(col, uBg, uGhost * (dyn ? .8 : .86)); col *= .86 + .28 * h; if (h > 1.0 - uGhost * .55) show = 0.0; }
  if (dyn && obj == uHot) col = mix(col, vec3(1.0), .35);
  col = mix(col, uBg, clamp((z - uFogFar * .45) / uFogFar, 0., .82)); col = mix(uBg, col, smoothstep(62.0, 47.0, abs(p.z)));
  gl_Position = uProj * v;
  gl_PointSize = clamp((dyn ? s * .62 : s) * uPx / z, uDpr * (uSweep ? 1.7 : 1.0), uDpr * (uSweep ? 3.4 : 3.8));
  if (show < h * .98 + .01) gl_Position = vec4(2., 2., 2., 1.);
  vC = col;
}`;
const POINT_FS = `#version 300 es
precision mediump float; in vec3 vC; out vec4 o;
void main() { vec2 c = gl_PointCoord - .5; if (dot(c, c) > .25) discard; o = vec4(vC, 1.0); }`;
const QUAD_VS = `#version 300 es
void main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;
const DEPTH = `uniform highp sampler2D uDepth; uniform vec2 uNF;
float dist(ivec2 q) { float d = texelFetch(uDepth, q, 0).r * 2.0 - 1.0; return 2.0 * uNF.x * uNF.y / (uNF.y + uNF.x - d * (uNF.y - uNF.x)); }`;
const EDL_FS = `#version 300 es
precision highp float; uniform sampler2D uColor; uniform vec3 uBg; uniform vec2 uRes; uniform float uRad, uGain; out vec4 o; ${DEPTH}
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy), hi = ivec2(uRes) - 1; vec4 c = texelFetch(uColor, q, 0); float z = log2(dist(q)), sum = 0.0;
  const vec2 dir[8] = vec2[8](vec2(1,0),vec2(.7,.7),vec2(0,1),vec2(-.7,.7),vec2(-1,0),vec2(-.7,-.7),vec2(0,-1),vec2(.7,-.7));
  for (int i = 0; i < 8; i++) for (int k = 1; k <= 2; k++) sum += max(0.0, z - log2(dist(clamp(q + ivec2(round(dir[i] * uRad * float(k))), ivec2(0), hi))) - .002) / float(k);
  vec2 u = gl_FragCoord.xy / uRes - .5; float vig = 1.0 - dot(u, u) * .55;
  vec3 back = uBg * (1.0 + .9 * smoothstep(.75, .0, length(u * vec2(1.0, 1.5)))); float shade = exp(-sum * uGain);
  o = vec4((c.a > .5 ? c.rgb * mix(.16, 1.0, shade) : back) * vig, 1.0);
}`;
const LINE_VS = `${HEAD}
layout(location=0) in vec3 aA; layout(location=1) in vec3 aB; layout(location=2) in vec3 aS;
uniform vec2 uRes; uniform float uWidth, uDyn, uAlpha, uBoxes; uniform int uHot; uniform vec3 uCol[${MAX}], uRing; out vec4 vC; out float vZ;
void main() {
  int obj = int(aS.z + .5); bool ring = obj >= ${MAX}; vec3 dz = vec3(0., 0., ring ? 0. : uOff[obj]); bool hot = obj == uHot;
  vec4 a = uProj * uView * vec4(aA + dz, 1.), b = uProj * uView * vec4(aB + dz, 1.), p = aS.y < .5 ? a : b;
  vec2 s = normalize((b.xy / b.w - a.xy / a.w) * uRes + 1e-5), n = vec2(-s.y, s.x);
  p.xy += n * aS.x * uWidth * (hot ? 1.9 : ring ? .7 : 1.) / uRes * p.w;
  gl_Position = (a.w < .6 || b.w < .6) ? vec4(2., 2., 2., 1.) : p; vZ = p.w;
  float al = ring ? uAlpha * .5 : hot ? 1. : uBoxes * uDyn * smoothstep(${Z_FAR}., 46., abs(aA.z + dz.z)) * clamp(1.2 - a.w / 90., .35, 1.);
  vC = vec4(ring ? uRing : uCol[obj], al);
}`;
const LINE_FS = `#version 300 es
precision highp float; in vec4 vC; in float vZ; out vec4 o; ${DEPTH}
void main() { float hid = smoothstep(.15, .6, vZ - dist(ivec2(gl_FragCoord.xy))); float a = vC.a * mix(1.0, .22, hid); o = vec4(vC.rgb * a, a); }`;

async function gunzip(url: string, signal: AbortSignal): Promise<ArrayBuffer> {
  const res = await fetch(url, { signal });
  if (!res.ok || !res.body) throw new Error(`${url}: ${res.status}`);
  return new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
}
/** Columns of zigzag deltas (3 bytes per axis), then class, then object id. */
function decode(buf: ArrayBuffer) {
  const b = new Uint8Array(buf), n = new DataView(buf).getUint32(0, true), pos = new Uint16Array(n * 4), tag = new Uint8Array(n * 4), t = 4 + 9 * n;
  for (let a = 0; a < 3; a++) {
    const o = 4 + a * 3 * n; let v = 0;
    for (let i = 0; i < n; i++) { const z = b[o + i] | (b[o + n + i] << 8) | (b[o + 2 * n + i] << 16); v += z & 1 ? -((z + 1) >> 1) : z >> 1; pos[i * 4 + a] = v; }
  }
  for (let i = 0; i < n; i++) { tag[i * 4] = b[t + i]; tag[i * 4 + 1] = b[t + n + i]; }
  return { n, pos, tag };
}

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const hex = (s: string): V3 => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255) as V3;

/** x: lake (-) to houses (+), y up, z along the street; yaw 0 looks up the street from behind. */
const CAMS: Record<View, { wide: Cam; tall: Cam }> = {
  scene: { wide: { x: 1.6, y: 3.9, z: -1.5, yaw: 0.74, pitch: 0.16, dist: 27 }, tall: { x: 1.6, y: 3.6, z: -4, yaw: 0.6, pitch: 0.22, dist: 33 } },
  sweep: { wide: { x: 1.2, y: 0.4, z: -8, yaw: 0.42, pitch: 0.66, dist: 31 }, tall: { x: 1.4, y: 0.4, z: -8, yaw: 0.3, pitch: 0.82, dist: 42 } },
  labels: { wide: { x: 0.5, y: 1.7, z: -1.5, yaw: 0.3, pitch: 0.27, dist: 19.5 }, tall: { x: 0.5, y: 1.5, z: 0, yaw: 0.16, pitch: 0.36, dist: 27 } },
};
/** Environment colours by class: road, pavement, wall, sign, tree, wire, street furniture. */
const ENV = ["#26324d", "#33425f", "#52638a", "#8794b8", "#2f8d7c", "#55627f", "#6d7a99", "#ffffff"].map(hex).flat();

export function createViewer(canvas: HTMLCanvasElement, opt: ViewerOptions = {}) {
  const src = opt.src ?? "/lidar", abort = new AbortController(), still = !!opt.still, bg = hex(BG);
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" });
  let alive = true, raf = 0, meta: SceneMeta | null = null, view: View = opt.view ?? "scene", ego = -1;
  let W = 1, H = 1, dpr = 1, quality = 1, visible = true, playing = !still, clock = 0, ramp = 0, last = 0, slow = 0, beam = 0, hasDetail = false;
  let hot = -1, focus = -1, pointer: [number, number] | null = null, nudged = false, grain = 1;
  // eased values: ghost dims the stacked cloud, sweep shows the single rotation, labels colours by class, boxes and rings are line alphas
  const now = { ghost: 0, sweep: 0, labels: 0, boxes: 0, rings: 0, dyn: 1 }, off = new Float32Array(MAX);
  let frozen = false, thaw = false;
  let cam: Cam = { ...CAMS[view].wide }, aim: Cam = { ...cam };
  const dense: { vao: WebGLVertexArrayObject; n: number }[] = []; let one: { vao: WebGLVertexArrayObject; n: number } | null = null;
  let lineVao: WebGLVertexArrayObject | null = null, lineN = 0, V = new Float32Array(16), P = new Float32Array(16);
  let fbo: WebGLFramebuffer | null = null, colorTex: WebGLTexture | null = null, depthTex: WebGLTexture | null = null;
  const types = new Float32Array(MAX * 3), boxCol = new Float32Array(MAX * 3);

  const api = { setView, focusOn, next, play, pause, isPlaying: () => playing, setVisible, dragBy, zoomBy, point, pick, resize, reset, destroy, frame: () => draw(), getView: () => view, camera: () => ({ ...cam }) };
  const dead = () => { if (!alive) return; alive = false; cancelAnimationFrame(raf); opt.onFail?.(); };
  if (!gl) { queueMicrotask(dead); return api; }

  const program = (vs: string, fs: string) => {
    const p = gl.createProgram()!;
    for (const [type, code] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(s));
    }
    gl.linkProgram(p); const cache: Record<string, WebGLUniformLocation | null> = {};
    return { p, u: (k: string) => (cache[k] ??= gl.getUniformLocation(p, k)) };
  };
  const points = program(POINT_VS, POINT_FS), edl = program(QUAD_VS, EDL_FS), lines = program(LINE_VS, LINE_FS), empty = gl.createVertexArray();
  const onLost = (e: Event) => { e.preventDefault(); dead(); };
  canvas.addEventListener("webglcontextlost", onLost);

  function buffer(data: ArrayBufferView, attrs: [loc: number, size: number, type: number, stride: number, offset: number, int?: boolean][]) {
    gl!.bindBuffer(gl!.ARRAY_BUFFER, gl!.createBuffer()); gl!.bufferData(gl!.ARRAY_BUFFER, data, gl!.STATIC_DRAW);
    for (const [loc, size, type, stride, offset, int] of attrs) { gl!.enableVertexAttribArray(loc); if (int) gl!.vertexAttribIPointer(loc, size, type, stride, offset); else gl!.vertexAttribPointer(loc, size, type, false, stride, offset); }
  }
  function upload(buf: ArrayBuffer) {
    const { n, pos, tag } = decode(buf), vao = gl!.createVertexArray()!; gl!.bindVertexArray(vao);
    buffer(pos, [[0, 3, gl!.UNSIGNED_SHORT, 8, 0]]); buffer(tag, [[1, 2, gl!.UNSIGNED_BYTE, 4, 0, true]]); return { vao, n };
  }
  function corners(o: RoadUser): V3[] {
    const c = Math.cos(o.yaw), s = Math.sin(o.yaw), out: V3[] = [];
    for (const y of [0.02, o.h + 0.08]) for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const lx = sx * (o.w / 2 + 0.08), lz = sz * (o.l / 2 + 0.08); out.push([o.x + c * lx + s * lz, y, o.z - s * lx + c * lz]); }
    return out;
  }
  function buildLines(m: SceneMeta) {
    const v: number[] = [], seg = (a: V3, b: V3, id: number) => { for (const [side, end] of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) v.push(...a, ...b, side, end, id); };
    const E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    m.objects.forEach((o, i) => {
      if (o.ego) return;
      const k = corners(o); for (const [a, b] of E) seg(k[a], k[b], i);
      // heading: a short tick from the middle of the front edge, as in labelling tools
      const f: V3 = [(k[2][0] + k[3][0]) / 2, 0.02, (k[2][2] + k[3][2]) / 2], t = Math.min(0.9, o.l * 0.3); seg(f, [f[0] + Math.sin(o.yaw) * t, 0.02, f[2] + Math.cos(o.yaw) * t], i);
    });
    for (const r of [10, 20, 30]) for (let i = 0; i < 96; i++) { const p = (k: number): V3 => [m.origin[0] + Math.sin((k * Math.PI) / 48) * r, 0.04, m.origin[2] + Math.cos((k * Math.PI) / 48) * r]; seg(p(i), p(i + 1), MAX); }
    lineVao = gl!.createVertexArray(); gl!.bindVertexArray(lineVao); lineN = v.length / 9;
    buffer(new Float32Array(v), [[0, 3, gl!.FLOAT, 36, 0], [1, 3, gl!.FLOAT, 36, 12], [2, 3, gl!.FLOAT, 36, 24]]);
  }
  function target() {
    const w = canvas.width, h = canvas.height, tex = (fmt: number, a: number, b: number) => { const t = gl!.createTexture(); gl!.bindTexture(gl!.TEXTURE_2D, t); gl!.texImage2D(gl!.TEXTURE_2D, 0, fmt, w, h, 0, a, b, null); for (const k of [gl!.TEXTURE_MIN_FILTER, gl!.TEXTURE_MAG_FILTER]) gl!.texParameteri(gl!.TEXTURE_2D, k, gl!.NEAREST); for (const k of [gl!.TEXTURE_WRAP_S, gl!.TEXTURE_WRAP_T]) gl!.texParameteri(gl!.TEXTURE_2D, k, gl!.CLAMP_TO_EDGE); return t; };
    gl!.deleteTexture(colorTex); gl!.deleteTexture(depthTex); fbo ??= gl!.createFramebuffer();
    colorTex = tex(gl!.RGBA8, gl!.RGBA, gl!.UNSIGNED_BYTE); depthTex = tex(gl!.DEPTH_COMPONENT24, gl!.DEPTH_COMPONENT, gl!.UNSIGNED_INT);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo); gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, colorTex, 0); gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.DEPTH_ATTACHMENT, gl!.TEXTURE_2D, depthTex, 0);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
  }

  function traffic() {
    meta!.objects.forEach((o, i) => {
      const along = Math.cos(o.yaw), walks = o.t === "pedestrian", speed = walks ? (o.x < -4 && Math.abs(along) > 0.9 ? 0.9 : 0) : along > 0 ? 5.2 : 4.6;
      const wobble = walks || o.ego ? 0 : Math.sin(clock * 0.5 + i * 2.1) * 0.55 - Math.sin(i * 2.1) * 0.55, span = 2 * Z_FAR;
      off[i] = ((((o.z + Math.sign(along) * (speed * clock + wobble) + Z_FAR) % span) + span) % span) - Z_FAR - o.z;
    });
  }
  const NEAR = 0.8, FAR = 170;
  let eye: V3 = [0, 0, 0], right: V3 = [1, 0, 0], up: V3 = [0, 1, 0], fwd: V3 = [0, 0, 1]; const scale = 1 / Math.tan((FOV * Math.PI) / 360);
  function camera() {
    const cp = Math.cos(cam.pitch); fwd = norm([Math.sin(cam.yaw) * cp, -Math.sin(cam.pitch), Math.cos(cam.yaw) * cp]);
    eye = [cam.x - fwd[0] * cam.dist, Math.max(0.6, cam.y - fwd[1] * cam.dist), cam.z - fwd[2] * cam.dist];
    right = norm(cross([0, 1, 0], fwd)); up = cross(fwd, right);
    V = new Float32Array([right[0], up[0], -fwd[0], 0, right[1], up[1], -fwd[1], 0, right[2], up[2], -fwd[2], 0, -dot(right, eye), -dot(up, eye), dot(fwd, eye), 1]);
    P = new Float32Array([(scale * H) / W, 0, 0, 0, 0, scale, 0, 0, 0, 0, -(FAR + NEAR) / (FAR - NEAR), -1, 0, 0, (-2 * FAR * NEAR) / (FAR - NEAR), 0]);
  }
  /** World to CSS pixels, plus depth. */
  function project(p: V3): V3 { const d = sub(p, eye), z = dot(d, fwd); return [((dot(d, right) * scale * H) / W / z / 2 + 0.5) * W, (0.5 - (dot(d, up) * scale) / z / 2) * H, z]; }
  function rect(i: number) {
    const ps = corners(meta!.objects[i]).map((c) => project([c[0], c[1], c[2] + off[i]])); if (ps.some((p) => p[2] < 1.5)) return null;
    const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1]), x = Math.min(...xs), y = Math.min(...ys); return { i, x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y, z: Math.min(...ps.map((p) => p[2])) };
  }
  function hit(px: number, py: number, pad: number) {
    let best = Infinity, id = -1;
    meta!.objects.forEach((o, i) => { if (o.ego || Math.abs(o.z + off[i]) > 48) return; const r = rect(i); if (r && px > r.x - pad && px < r.x + r.w + pad && py > r.y - pad && py < r.y + r.h + pad && r.z < best) { best = r.z; id = i; } });
    return id;
  }

  // ---- labels: a small pool of elements, placed nearest first, skipping any that would overlap
  const pool: HTMLSpanElement[] = [];
  function tags() {
    if (!opt.tags || !meta) return;
    const placed: { x: number; y: number; w: number }[] = []; let used = 0;
    const on = view === "labels" || view === "sweep" ? now.boxes * now.dyn > 0.6 : false, max = W < 560 ? 6 : 13;
    const list = meta.objects.map((o, i) => (o.ego || Math.abs(o.z + off[i]) > 44 || (!on && i !== hot && i !== focus) ? null : rect(i))).filter((r) => r !== null).sort((a, b) => (b.i === hot || b.i === focus ? 1 : 0) - (a.i === hot || a.i === focus ? 1 : 0) || a.z - b.z);
    for (const r of list) {
      if (used >= max) break;
      const o = meta.objects[r.i], text = view === "sweep" ? `${o.n} pts` : o.t, w = text.length * 6.7 + 12, x = Math.round(r.x), y = Math.round(r.y - 21);
      if (x < 4 || x + w > W - 4 || y < 4 || y > H - 30 || placed.some((q) => x < q.x + q.w + 3 && x + w + 3 > q.x && Math.abs(y - q.y) < 21)) continue;
      const el = (pool[used] ??= opt.tags.appendChild(document.createElement("span"))), color = view === "sweep" ? (o.n < MIN_POINTS ? FEW : OK) : typeColor[o.t];
      if (el.textContent !== text) el.textContent = text; el.style.cssText = `display:block;transform:translate(${x}px,${y}px);background:${color}`; placed.push({ x, y, w }); used++;
    }
    if (on && ego >= 0) { // the car that carries the sensor
      const o = meta.objects[ego], [x, y, z] = project([o.x, o.h + 0.5, o.z + off[ego]]), w = 54;
      if (z > 2 && x > w && x < W - w && y > 24 && y < H - 24 && !placed.some((q) => Math.abs(x - w / 2 - q.x) < q.w && Math.abs(y - 10 - q.y) < 21)) { const el = (pool[used] ??= opt.tags.appendChild(document.createElement("span"))); if (el.textContent !== "sensor") el.textContent = "sensor"; el.style.cssText = `display:block;transform:translate(${Math.round(x - w / 2)}px,${Math.round(y - 10)}px);background:#f4f7fc`; used++; }
    }
    for (let k = used; k < pool.length; k++) pool[k].style.display = "none";
    if (view === "sweep" && now.rings > 0.6) for (const r of [10, 20, 30]) {
      const [x, y, z] = project([meta.origin[0] - r * Math.sin(0.9 - cam.yaw), 0, meta.origin[2] + r * Math.cos(0.9 - cam.yaw)]), k = used++; if (z < 2 || x < 8 || x > W - 48 || y < 8 || y > H - 28) continue;
      const el = (pool[k] ??= opt.tags.appendChild(document.createElement("span"))); el.textContent = `${r} m`; el.style.cssText = `display:block;transform:translate(${Math.round(x)}px,${Math.round(y - 9)}px);color:#9ea8ba;background:none`;
    }
  }

  function draw() {
    if (!alive || !meta || !gl || !fbo) return;
    traffic(); camera(); hot = pointer ? hit(pointer[0], pointer[1], 5) : -1;
    const lit = hot >= 0 ? hot : focus, px = (canvas.height * scale) / 2;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(bg[0], bg[1], bg[2], 0); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const p = points; gl.useProgram(p.p); gl.uniformMatrix4fv(p.u("uView"), false, V); gl.uniformMatrix4fv(p.u("uProj"), false, P); gl.uniform1fv(p.u("uOff"), off);
    gl.uniform1f(p.u("uQ"), meta.q); gl.uniform3fv(p.u("uOrigin"), meta.off); gl.uniform3fv(p.u("uSensor"), meta.origin); gl.uniform1f(p.u("uPx"), px); gl.uniform1f(p.u("uDpr"), dpr); gl.uniform1f(p.u("uSize"), 0.088 * grain);
    gl.uniform1f(p.u("uDyn"), now.dyn); gl.uniform1f(p.u("uGhost"), now.ghost); gl.uniform1f(p.u("uBeam"), beam); gl.uniform1f(p.u("uLabels"), now.labels); gl.uniform1f(p.u("uReveal"), now.sweep); gl.uniform1f(p.u("uFogFar"), 62);
    gl.uniform3fv(p.u("uBg"), bg); gl.uniform3fv(p.u("uEnv"), ENV); gl.uniform3fv(p.u("uType"), types); gl.uniform1i(p.u("uHot"), lit);
    gl.uniform1i(p.u("uSweep"), 0); for (const s of dense) { gl.bindVertexArray(s.vao); gl.drawArrays(gl.POINTS, 0, s.n); }
    if (one && now.sweep > 0.01) { gl.uniform1i(p.u("uSweep"), 1); gl.bindVertexArray(one.vao); gl.drawArrays(gl.POINTS, 0, one.n); }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.DEPTH_TEST); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, depthTex); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, colorTex);
    const e = edl; gl.useProgram(e.p); gl.uniform1i(e.u("uDepth"), 0); gl.uniform1i(e.u("uColor"), 1); gl.uniform2f(e.u("uNF"), NEAR, FAR); gl.uniform2f(e.u("uRes"), canvas.width, canvas.height); gl.uniform1f(e.u("uRad"), 1.25 * dpr); gl.uniform1f(e.u("uGain"), 1.5 * (1 - 0.75 * now.sweep)); gl.uniform3fv(e.u("uBg"), bg);
    gl.bindVertexArray(empty); gl.drawArrays(gl.TRIANGLES, 0, 3);

    const l = lines; gl.useProgram(l.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniformMatrix4fv(l.u("uView"), false, V); gl.uniformMatrix4fv(l.u("uProj"), false, P); gl.uniform1fv(l.u("uOff"), off); gl.uniform1i(l.u("uDepth"), 0); gl.uniform2f(l.u("uNF"), NEAR, FAR);
    gl.uniform2f(l.u("uRes"), canvas.width, canvas.height); gl.uniform1f(l.u("uWidth"), 1.35 * dpr); gl.uniform1f(l.u("uDyn"), now.dyn); gl.uniform1f(l.u("uBoxes"), now.boxes); gl.uniform1f(l.u("uAlpha"), now.rings); gl.uniform1i(l.u("uHot"), lit); gl.uniform3f(l.u("uRing"), 0.5, 0.58, 0.75);
    meta.objects.forEach((o, i) => boxCol.set(hex(view === "sweep" ? (o.n < MIN_POINTS ? FEW : OK) : typeColor[o.t] ?? OK), i * 3)); gl.uniform3fv(l.u("uCol"), boxCol);
    gl.bindVertexArray(lineVao); gl.drawArrays(gl.TRIANGLES, 0, lineN); tags();
  }

  function follow() { // a focused road user keeps moving: the camera travels with it
    if (focus < 0 || !meta) return; const o = meta.objects[focus]; aim.x = o.x; aim.y = o.h * 0.55; aim.z = o.z + off[focus];
  }
  function tick(t: number) {
    raf = 0; if (!alive || !visible) { last = 0; return; }
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
    if (last && t - last > 26) slow++; else slow = Math.max(0, slow - 1);
    if (slow > 24 && quality > 0.5) { quality -= 0.15; slow = 0; resize(); } // steady slow frames: draw fewer pixels
    last = t; let moving = false;
    // the single rotation is one instant, so traffic fades out, returns to that instant and fades back in
    const want = view === "sweep"; if (want !== frozen && !thaw) thaw = true;
    if (thaw) { now.dyn = Math.max(0, now.dyn - dt * 5); if (now.dyn === 0) { frozen = want; clock = 0; ramp = 0; traffic(); follow(); thaw = false; } moving = true; }
    else if (now.dyn < 1) { now.dyn = Math.min(1, now.dyn + dt * 2.5); moving = true; }
    if (playing) { if (!frozen) { ramp = Math.min(1, ramp + dt / 2.4); clock += dt * ramp * ramp * (3 - 2 * ramp) * (view === "labels" ? 0.55 : 0.8); } beam = (beam + dt * 0.28) % 1; if (!nudged && focus < 0) aim.yaw += dt * 0.012 * Math.sin(t / 5200); }
    const to = goals(), k = 1 - Math.exp(-dt * 4.2);
    for (const key of Object.keys(to) as (keyof typeof to)[]) { const d = to[key] - now[key]; if (Math.abs(d) > 0.002) { now[key] += d * k; moving = true; } else now[key] = to[key]; }
    follow(); const g = 1 - Math.exp(-dt * (focus >= 0 ? 5 : 3.4));
    for (const key of Object.keys(cam) as (keyof Cam)[]) { const d = aim[key] - cam[key]; cam[key] += d * g; if (Math.abs(d) > (key === "yaw" || key === "pitch" ? 0.0004 : 0.004)) moving = true; }
    draw(); if (playing || moving) raf = requestAnimationFrame(tick); else last = 0;
  }
  function goals() { return { ghost: view === "sweep" ? 1 : 0, sweep: view === "sweep" ? 1 : 0, labels: view === "labels" ? 1 : 0, boxes: view === "scene" ? 0 : 1, rings: view === "sweep" ? 1 : 0 }; }
  function settle() { Object.assign(now, goals(), { dyn: 1 }); clock = 0; frozen = view === "sweep"; if (meta) { traffic(); follow(); } cam = { ...aim }; draw(); }
  function wake() { if (!alive || !meta) return; if (still) { settle(); return; } if (visible && !raf) raf = requestAnimationFrame(tick); }

  function preset(v: View): Cam { const { wide, tall } = CAMS[v], t = clamp((W / H - 0.8) / 0.8, 0, 1), m = (a: number, b: number) => a + (b - a) * t; return { x: m(tall.x, wide.x), y: m(tall.y, wide.y), z: m(tall.z, wide.z), yaw: m(tall.yaw, wide.yaw), pitch: m(tall.pitch, wide.pitch), dist: m(tall.dist, wide.dist) }; }
  function setFocus(i: number) { if (i !== focus) { focus = i; opt.onFocus?.(i < 0 ? null : i); } }
  function setView(v: View) { view = v; setFocus(-1); nudged = false; aim = preset(v); wake(); }
  function reset() { setFocus(-1); nudged = false; aim = preset(view); wake(); }
  function focusOn(i: number) { if (!meta || i < 0) { reset(); return; } const o = meta.objects[i]; setFocus(i); aim = { ...aim, pitch: 0.36, dist: clamp(o.l * 1.5 + 6, 7, 13) }; follow(); wake(); }
  /** Step through the road users, nearest to the sensor first. */
  function next() { if (!meta) return; const order = meta.objects.map((o, i) => ({ o, i })).filter(({ o }) => !o.ego && o.d < 32).sort((a, b) => a.o.d - b.o.d).map(({ i }) => i); focusOn(order[(order.indexOf(focus) + 1) % order.length]); }
  function play() { playing = true; wake(); }
  function pause() { playing = false; wake(); }
  function setVisible(v: boolean) { visible = v; if (v) wake(); }
  function dragBy(dx: number, dy: number) { nudged = true; aim.yaw = clamp(aim.yaw + dx * 0.0052, -0.75, 2.2); aim.pitch = clamp(aim.pitch + dy * 0.0038, 0.05, 1.35); wake(); }
  function zoomBy(f: number) { nudged = true; aim.dist = clamp(aim.dist * f, 5, 55); wake(); }
  function point(p: [number, number] | null) { pointer = p; if (!still && !raf) wake(); else if (still) draw(); }
  function pick(px: number, py: number) { if (!meta) return -1; const i = hit(px, py, 7); if (i >= 0) focusOn(i); return i; }
  function resize() {
    if (!gl) return;
    const r = canvas.getBoundingClientRect(), first = W === 1; W = Math.max(1, r.width); H = Math.max(1, r.height);
    dpr = clamp(window.devicePixelRatio || 1, 1.5, opt.maxDpr ?? 2) * quality; // 1x screens are drawn at 1.5x and scaled down, which smooths the points
    const w = Math.round(W * dpr), h = Math.round(H * dpr); if (canvas.width !== w || canvas.height !== h || !fbo) { canvas.width = w; canvas.height = h; target(); }
    if (!nudged && focus < 0) { aim = preset(view); if (first) cam = { ...aim }; } if (meta) draw();
  }
  function destroy() { alive = false; abort.abort(); cancelAnimationFrame(raf); canvas.removeEventListener("webglcontextlost", onLost); pool.forEach((e) => e.remove()); gl?.getExtension("WEBGL_lose_context")?.loseContext(); }

  (async () => {
    try {
      const [m, base, sweep] = await Promise.all([fetch(`${src}/scene.json`, { signal: abort.signal }).then((r) => r.json() as Promise<SceneMeta>), gunzip(`${src}/base.bin`, abort.signal), gunzip(`${src}/sweep.bin`, abort.signal)]);
      if (!alive) return;
      dense.push(upload(base)); one = upload(sweep); buildLines(m); meta = m; ego = m.objects.findIndex((o) => o.ego); m.objects.forEach((o, i) => types.set(hex(i === ego ? "#f4f7fc" : typeColor[o.t] ?? "#f4f7fc"), i * 3));
      grain = 1.7; resize(); Object.assign(now, goals()); frozen = view === "sweep"; opt.onReady?.(m); wake();
      if (opt.detail) { const more = await gunzip(`${src}/detail.bin`, abort.signal); if (alive) { dense.push(upload(more)); hasDetail = true; grain = 1; if (still || !playing) draw(); } }
    } catch (e) { if (alive && (e as Error).name !== "AbortError") dead(); }
  })();
  return Object.assign(api, { hasDetail: () => hasDetail });
}
export type Viewer = ReturnType<typeof createViewer>;
