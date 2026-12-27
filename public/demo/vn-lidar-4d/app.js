/* VN-LiDAR-4D: public demo page. Every number is precomputed in data/; the page only draws. */
"use strict";

const OUT = {
  collision: { c: "#ff5d6c", vi: "Va chạm" },
  near_miss: { c: "#ffc53d", vi: "Suýt va" },
  safe: { c: "#3ddc97", vi: "An toàn" },
};
const TYPE_VI = { car: "ô tô", motorcycle: "xe máy", pedestrian: "người đi bộ", bicycle: "xe đạp" };
const MECH_VI = { K1: "Tạt đầu", K2: "Người băng ngang", K5: "Lao ra từ ngõ" };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = (x, d = 2) => (x === null || x === undefined || Number.isNaN(x) ? "–" : Number(x).toFixed(d).replace(".", ","));
const el = (tag, attrs = {}, html = "") => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e; };
const badge = (o) => `<span class="badge" style="background:${OUT[o].c}">${OUT[o].vi}</span>`;

const S = { m: null, sid: null, rows: {}, cache: new Map(), tab: location.hash === "#case" ? "case" : "studio", still: matchMedia("(prefers-reduced-motion: reduce)").matches, studio: {}, filt: { weather: "all", brake: "all", kept: false, flip: false } };

/* ---------------------------------------------------------------- compact file -> original label frames
   data/<scene>/variants/<id>.json stores each frame as one flat array; this rebuilds the full labels. */
function unpack(sid, vid, d) {
  const pose = (s, a, i) => ({ actor_id: s.actor_id, type: s.type, center_xyz: [a[i], a[i + 1], a[i + 2]], size_lwh: s.size_lwh, yaw_deg: a[i + 3], velocity_xz: [a[i + 4], a[i + 5]], speed_mps: a[i + 6] });
  const frames = d.frames.map((a, k) => ({
    frame_id: k, sim_time: a[0], coordinate_system: "unity_world_y_up_z_fwd_x_right",
    ego: { ...pose(d.ego, a, 2), brake_decel_mps2: a[9], tire: { slip_front: a[10], slip_rear: a[11], mu_used: a[12], brake_force_N: a[13], abs_active: !!a[14] } },
    objects: d.objects.map((s, j) => pose(s, a, 15 + j * 7)), ttc_s: a[1],
  }));
  return { variant_id: vid, scenario_id: sid, params: d.params, outcome: d.outcome, frames, gap: d.gap, phys: d.phys || null };
}
/* ---------------------------------------------------------------- label frame -> what the scene draws */
function readFrame(f) {
  const ob = (o) => ({
    id: o.actor_id, type: o.type, x: o.center_xyz[0], y: o.center_xyz[1], z: o.center_xyz[2],
    L: o.size_lwh[0], W: o.size_lwh[1], H: o.size_lwh[2], vx: o.velocity_xz[0], vz: o.velocity_xz[1],
    speed: o.speed_mps, decel: o.brake_decel_mps2 || 0,
  });
  return { t: f.sim_time, ego: ob(f.ego), objs: f.objects.map(ob), ttc: f.ttc_s };
}

/* ---------------------------------------------------------------- tai du lieu */
const videoURL = (u) => { if (!S.vblob) S.vblob = new Map(); if (!S.vblob.has(u)) S.vblob.set(u, fetch(u).then((r) => r.blob()).then((b) => URL.createObjectURL(b)).catch(() => u)); return S.vblob.get(u); };
async function getJSON(url) { const r = await fetch(url); if (!r.ok) throw new Error(url + " " + r.status); return r.json(); }
async function loadVariant(sid, vid) {
  const k = sid + "/" + vid;
  if (!S.cache.has(k)) S.cache.set(k, getJSON(`data/${sid}/variants/${vid}.json`).then((d) => { const v = unpack(sid, vid, d); v.F = v.frames.map(readFrame); return v; }));
  return S.cache.get(k);
}
const scen = () => S.m.scenarios.find((s) => s.scenario_id === S.sid);

/* ---------------------------------------------------------------- player dung chung */
const P = {
  v: null, t: 0, playing: false, rate: 1,
  load(v) { this.v = v; this.t = v.F[0].t; this.t0 = v.F[0].t; this.t1 = v.F[v.F.length - 1].t; this.playing = !S.still; onVariantLoaded(); },
  tick(dt) {
    if (!this.v) return;
    if (!this.playing) return;
    this.t += dt * this.rate;
    if (this.t > this.t1 + 1.2) this.t = this.t0;
  },
  state() {
    const F = this.v.F, t = Math.min(this.t, this.t1);
    let i = Math.max(0, Math.min(F.length - 2, Math.floor((t - this.t0) * S.m.label_hz)));
    while (i < F.length - 2 && F[i + 1].t < t) i++;
    while (i > 0 && F[i].t > t) i--;
    const a = F[i], b = F[i + 1] || a, u = b.t > a.t ? Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t))) : 0;
    const lerp = (p, q) => ({ ...p, x: p.x + (q.x - p.x) * u, z: p.z + (q.z - p.z) * u, vx: p.vx + (q.vx - p.vx) * u, vz: p.vz + (q.vz - p.vz) * u, speed: p.speed + (q.speed - p.speed) * u, decel: p.decel + (q.decel - p.decel) * u });
    const idx = u < 0.5 ? i : i + 1;
    return { t, i: idx, ego: lerp(a.ego, b.ego), objs: a.objs.map((o, k) => lerp(o, b.objs[k] || o)), gap: this.v.gap[idx], ttc: F[idx].ttc };
  },
};

/* ---------------------------------------------------------------- canh 3D */
const V3 = {
  ok: false, cam: "chase",
  init() {
    const tpl = $("#viewerTpl").content.cloneNode(true);
    this.root = tpl.querySelector("#viewer");
    this.stage = tpl.querySelector("#stage");
    document.body.appendChild(tpl);
    this.root.remove();
    try {
      const c = document.createElement("canvas");
      if (!window.THREE || !(c.getContext("webgl") || c.getContext("experimental-webgl"))) throw new Error("no webgl");
      this.r = new THREE.WebGLRenderer({ antialias: true });
      this.r.setPixelRatio(Math.min(devicePixelRatio, 2));
      this.r.shadowMap.enabled = true;
      this.r.shadowMap.type = THREE.PCFSoftShadowMap;
      this.r.outputEncoding = THREE.sRGBEncoding;
      this.stage.appendChild(this.r.domElement);
      this.ok = true;
    } catch (e) {
      this.stage.innerHTML = `<div class="nogl">Trình duyệt này không bật được WebGL nên không hiện cảnh 3D.<br>Bản đồ tình huống và các biểu đồ vẫn xem được.</div>`;
      return;
    }
    const s = (this.scene = new THREE.Scene());
    s.background = new THREE.Color(0x0b1016);
    s.fog = new THREE.Fog(0x0b1016, 60, 170);
    this.camera = new THREE.PerspectiveCamera(55, 1.6, 0.1, 400);
    s.add(new THREE.HemisphereLight(0xcfe8ff, 0x1a1f26, 0.75));
    const sun = (this.sun = new THREE.DirectionalLight(0xfff1d6, 1.0));
    sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 120 });
    s.add(sun, sun.target);
    this.world = new THREE.Group(); s.add(this.world);
    this.labelMat = new THREE.LineBasicMaterial({ color: 0x3ad1e6, transparent: true, opacity: 0.95 });
    this.gapLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: 0.3, gapSize: 0.2 }));
    s.add(this.gapLine);
    this.controls = new THREE.OrbitControls(this.camera, this.r.domElement);
    this.controls.enableDamping = true; this.controls.enabled = false;
    this.rain = this.makeRain(); s.add(this.rain);
    this.lidPts = this.makeLidar(); s.add(this.lidPts);
    new ResizeObserver(() => this.resize()).observe(this.stage);
    $$("#cams button", this.root).forEach((b) => b.onclick = () => this.setCam(b.dataset.cam));
  },
  setCam(c) {
    this.cam = c;
    $$("#cams button", this.root).forEach((b) => b.classList.toggle("on", b.dataset.cam === c));
    this.controls.enabled = c === "orbit";
    const note = $("#camNote", this.root);
    note.classList.toggle("show", c === "driver");
    note.textContent = "Camera sim cố định cam_front (cao 1,10 m · chúi 5° · FOV 60°). Đây là góc dựng trong mô phỏng.";
    if (c === "orbit" && this.focus) { this.controls.target.copy(this.focus); this.camera.position.copy(this.focus).add(new THREE.Vector3(18, 14, 18)); }
    this.camera.fov = c === "driver" ? 60 : 55; this.camera.updateProjectionMatrix();
  },
  mount(host) { if (this.root.parentNode !== host) host.appendChild(this.root); this.resize(); },
  resize() {
    if (!this.ok) return;
    const w = this.stage.clientWidth, h = this.stage.clientHeight;
    if (!w || !h) return;
    this.r.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  },
  makeRain() {
    const n = 1400, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - 0.5) * 50; p[i * 3 + 1] = Math.random() * 25; p[i * 3 + 2] = (Math.random() - 0.5) * 70; }
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x9fc6e8, size: 0.09, transparent: true, opacity: 0.7 }));
    pts.visible = false; return pts;
  },
  /* dung duong + xe cho 1 bien the. Unity (x phai, z toi) -> three (x, y, -z) */
  build(v, sc) {
    if (!this.ok) return;
    const W = this.world; while (W.children.length) W.remove(W.children[0]);
    const wet = v.params.weather === "wet";
    const F = v.F, zEnd = F[F.length - 1].ego.z, act0 = F[0].objs[0];
    const road = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 420), new THREE.MeshStandardMaterial({ color: wet ? 0x1b2129 : 0x30353b, roughness: wet ? 0.18 : 0.95, metalness: wet ? 0.55 : 0.0 }));
    road.rotation.x = -Math.PI / 2; road.position.set(0, 0, -150); road.receiveShadow = true; W.add(road);
    const walkM = new THREE.MeshStandardMaterial({ color: 0x4a4f55, roughness: 0.9 });
    for (const sx of [-1, 1]) {
      const sw = new THREE.Mesh(new THREE.BoxGeometry(3, 0.15, 420), walkM); sw.position.set(sx * 6.75, 0.075, -150); sw.receiveShadow = true; W.add(sw);
      const edge = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 420), new THREE.MeshBasicMaterial({ color: 0xdedede })); edge.rotation.x = -Math.PI / 2; edge.position.set(sx * 5.1, 0.01, -150); W.add(edge);
    }
    const dashM = new THREE.MeshBasicMaterial({ color: 0xe8e8e8 });
    for (const lx of [-1.75, 1.75]) for (let z = 20; z > -330; z -= 9) { const d = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 3), dashM); d.rotation.x = -Math.PI / 2; d.position.set(lx, 0.012, z); W.add(d); }
    // vi tri cat duong cua doi tuong (K2/K5): via he, ngo
    const zc = -act0.z, side = Math.sign(act0.x) || 1;
    if (sc.mechanism === "K2") for (let x = -4.6; x <= 4.6; x += 1.0) { const st = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 3.2), dashM); st.rotation.x = -Math.PI / 2; st.position.set(x, 0.013, zc); W.add(st); }
    if (sc.mechanism === "K5") { const al = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), new THREE.MeshStandardMaterial({ color: wet ? 0x1b2129 : 0x2b3035, roughness: 0.9 })); al.rotation.x = -Math.PI / 2; al.position.set(side * 12, 0.02, zc); al.receiveShadow = true; W.add(al); }
    // nha hai ben (de co chieu sau), chua khoang trong cho ngo
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const cols = [0x3a4450, 0x4a3f3a, 0x3d4a44, 0x50463a, 0x3b3f52, 0x55504a];
    for (const sx of [-1, 1]) for (let z = 25; z > -260;) {
      const w = 4 + rnd() * 3, h = 6 + rnd() * 14, d = 7 + rnd() * 4;
      const cz = z - w / 2;
      if (!(sc.mechanism === "K5" && sx === side && Math.abs(cz - zc) < 5.5)) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(d, h, w - 0.4), new THREE.MeshStandardMaterial({ color: cols[Math.floor(rnd() * cols.length)], roughness: 0.85 }));
        b.position.set(sx * (8.25 + d / 2), h / 2, cz); b.castShadow = true; b.receiveShadow = true; W.add(b);
        if (rnd() > 0.35) { const sign = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.9, w * 0.7), new THREE.MeshStandardMaterial({ color: [0xd94b3d, 0x2f7fd8, 0xe0b23a, 0x3fa66b][Math.floor(rnd() * 4)], emissive: 0x111111 })); sign.position.set(sx * 8.2, 3.2, cz); W.add(sign); }
      }
      z -= w;
    }
    if (sc.has_occluder) { const van = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.4, 5.2), new THREE.MeshStandardMaterial({ color: 0xc9ccd1, roughness: 0.6 })); van.position.set(side * 4.1, 1.2, zc + 6.5); van.castShadow = true; W.add(van); }
    this.statics = W.children.slice();   // an khi xem LiDAR (chi con dam diem + hop nhan)
    this.lidWant = undefined; this.lidF = -1;
    // xe
    this.ego = this.makeActor("car", 0x4c8dff, true); W.add(this.ego.g);
    this.acts = F[0].objs.map((o) => { const a = this.makeActor(o.type, 0xff9f43, false); W.add(a.g); return a; });
    this.trailE = this.makeTrail(0x4c8dff); this.trailA = this.makeTrail(0xff9f43); W.add(this.trailE.line, this.trailA.line);
    this.rain.visible = wet;
    this.buildSkid(v);
    this.zMid = -(F[0].ego.z + zEnd) / 2;
    this.focus = new THREE.Vector3(0, 0, -(v.outcome.t_conflict_s ? this.egoZAt(v, v.outcome.t_conflict_s) : zEnd));
    if (this.cam === "orbit") this.setCam("orbit");
  },
  buildSkid(v) {   // vet lop: chi khi banh truot > 0,5 (gan bo), theo engine 50 Hz
    this.skid = null;
    const ph = v.phys; if (!ph) return;
    const pos = (t) => { let a = v.F[0]; for (const f of v.F) { if (f.t > t) { const u = (t - a.t) / Math.max(1e-6, f.t - a.t); return { x: a.ego.x + (f.ego.x - a.ego.x) * u, z: a.ego.z + (f.ego.z - a.ego.z) * u }; } a = f; } return { x: a.ego.x, z: a.ego.z }; };
    const P3 = [], times = [];
    for (let i = 1; i < ph.v.length; i++) {
      const t0 = ph.t0 + (i - 1) * ph.dt, t1 = t0 + ph.dt, a = pos(t0), b = pos(t1);
      for (const [lx, lz, sl] of [[-0.85, -1.4, ph.slip_f[i]], [0.85, -1.4, ph.slip_f[i]], [-0.85, 1.4, ph.slip_r[i]], [0.85, 1.4, ph.slip_r[i]]]) {
        if (sl < 0.5) continue;
        const w = 0.11, x0 = a.x + lx, x1 = b.x + lx, z0 = -a.z + lz, z1 = -b.z + lz;
        P3.push(x0 - w, 0.016, z0, x0 + w, 0.016, z0, x1 + w, 0.016, z1, x0 - w, 0.016, z0, x1 + w, 0.016, z1, x1 - w, 0.016, z1);
        times.push(t1);
      }
    }
    if (!P3.length) return;
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P3, 3)); g.setDrawRange(0, 0);
    this.skid = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x050505, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
    this.skid.userData.times = times; this.world.add(this.skid);
  },
  /* Simulated LiDAR: int16 centimetres in the sensor frame, moved to the world with each frame's pose. */
  LCOL: { 0: [0.34, 0.42, 0.52], 1: [0.28, 0.32, 0.36], 2: [0.5, 0.53, 0.56], 3: [0.3, 0.55, 0.78], 4: [0.95, 0.85, 0.3], 5: [0.88, 0.88, 0.95] },
  makeLidar() {
    const g = new THREE.BufferGeometry(), N = 60000;
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setDrawRange(0, 0);
    const p = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.08, vertexColors: true }));
    p.visible = false; p.frustumCulled = false; return p;
  },
  hasLidar() { return !!P.v && scen().lidar === P.v.variant_id; },
  lidarOn() { return this.hasLidar() && $("#chkLidar", this.root).checked; },
  lidarView() {
    const on = this.lidarOn() && !!this.lid;
    (this.statics || []).forEach((o) => { o.visible = !on; });
    (this.acts || []).forEach((a) => { a.body.visible = !on; });
    this.lidPts.visible = on; if (on) this.lidF = -1;
  },
  lidTag(s) { const t = $("#lidTag", this.root); t.textContent = s; t.style.display = s ? "block" : "none"; },
  async ensureLidar() {
    if (!this.lidarOn() || !P.v) { this.lidarView(); this.lidTag(""); return; }
    const key = P.v.scenario_id + "/" + P.v.variant_id;
    if (this.lidKey === key && this.lid) { this.lidarView(); return; }
    this.lidKey = key; this.lid = null; this.lidarView(); this.lidTag("Đang tải LiDAR…");
    const base = `data/${P.v.scenario_id}/lidar`;
    try {
      const [m, z] = await Promise.all([getJSON(base + ".json"), fetch(base + ".bin.gz").then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })]);
      const h = new Uint8Array(z, 0, 2), packed = h[0] === 0x1f && h[1] === 0x8b;   // some hosts unpack .gz on the way
      const buf = packed ? await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : z;
      if (this.lidKey !== key) return;
      this.lid = { m, buf };
    } catch (e) {
      if (this.lidKey === key) this.lidTag("Không tải được LiDAR.");
      return;
    }
    this.lidarView();
  },
  lidarStep(st) {
    if (!this.lid || !this.lidPts.visible) return;
    const F = this.lid.m.frames; let k = 0; while (k + 1 < F.length && F[k + 1].t <= st.t + 1e-6) k++;
    if (k === this.lidF) return; this.lidF = k;
    const f = F[k], n = Math.min(f.n, 60000), q = new Int16Array(this.lid.buf, f.off, f.n * 3), cl = new Uint8Array(this.lid.buf, f.off + f.n * 6, f.n);
    const [px, py, pz, yaw] = f.pose, cs = Math.cos(yaw), sn = Math.sin(yaw);
    const g = this.lidPts.geometry, A = g.attributes.position.array, C = g.attributes.color.array;
    for (let i = 0; i < n; i++) {
      const x = q[i * 3] / 100, y = q[i * 3 + 1] / 100, z = q[i * 3 + 2] / 100;
      A[i * 3] = cs * x + sn * z + px; A[i * 3 + 1] = y + py; A[i * 3 + 2] = -(-sn * x + cs * z + pz);
      const c = cl[i] >= 10 ? [1, 0.62, 0.26] : (this.LCOL[cl[i]] || [0.6, 0.6, 0.6]);
      C[i * 3] = c[0]; C[i * 3 + 1] = c[1]; C[i * 3 + 2] = c[2];
    }
    g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; g.setDrawRange(0, n);
    const VN = { motorcycle: "xe máy", car: "ô tô", pedestrian: "người đi bộ", bicycle: "xe đạp", person: "người đi bộ" };
    const objs = P.v.frames[0].objects, parts = Object.entries(f.num_lidar_pts).map(([id, nn]) => {
      const o = objs.find((x) => String(x.actor_id) === id); return `${VN[o && o.type] || "đối tượng " + id}: ${nn} điểm${nn === 0 ? " (bị che, LiDAR không thấy)" : ""}`;
    });
    this.lidTag(`LiDAR mô phỏng 32 tia · 10 Hz · ${parts.join(" · ")}`);
  },
  egoZAt(v, t) { let best = v.F[0]; for (const f of v.F) if (Math.abs(f.t - t) < Math.abs(best.t - t)) best = f; return best.ego.z; },
  makeTrail(color) { const n = 80, g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setDrawRange(0, 0); return { line: new THREE.Line(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.55 })), n }; },
  makeActor(type, color, isEgo) {
    const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.2 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x111820, roughness: 0.3, metalness: 0.4 });
    const add = (geo, mat, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = true; body.add(o); return o; };
    let lights = null; const wheels = [];
    body.rotation.order = "YXZ";
    if (type === "car") {
      add(new THREE.BoxGeometry(1.8, 0.75, 4.5), m, 0, 0.55, 0);
      add(new THREE.BoxGeometry(1.6, 0.6, 2.3), dark, 0, 1.2, 0.25);
      const wg = new THREE.CylinderGeometry(0.33, 0.33, 0.25, 18); wg.rotateZ(Math.PI / 2);
      const spokeM = new THREE.MeshStandardMaterial({ color: 0xc9d3dd, roughness: 0.4, metalness: 0.6 });
      for (const [x, z] of [[-0.85, -1.4], [0.85, -1.4], [-0.85, 1.4], [0.85, 1.4]]) {   // z < 0 = banh truoc
        const wgp = new THREE.Group(); wgp.position.set(x, 0.33, z); body.add(wgp);
        const tire = new THREE.Mesh(wg, dark); tire.castShadow = true; wgp.add(tire);
        for (const a of [0, Math.PI / 2]) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.46, 0.06), spokeM); sp.rotation.x = a; wgp.add(sp); }   // nan: thay banh quay / dung
        wheels.push({ g: wgp, front: z < 0 });
      }
      if (isEgo) {
        const lm = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff2020, emissiveIntensity: 0.1 });
        lights = lm; add(new THREE.BoxGeometry(0.35, 0.16, 0.06), lm, -0.62, 0.75, 2.26); add(new THREE.BoxGeometry(0.35, 0.16, 0.06), lm, 0.62, 0.75, 2.26);
      }
    } else if (type === "motorcycle" || type === "bicycle") {
      add(new THREE.BoxGeometry(0.32, 0.5, 1.8), m, 0, 0.55, 0);
      const wg = new THREE.CylinderGeometry(0.3, 0.3, 0.12, 14); wg.rotateZ(Math.PI / 2);
      add(wg, dark, 0, 0.3, -0.7); add(wg, dark, 0, 0.3, 0.7);
      add(new THREE.CylinderGeometry(0.2, 0.24, 0.7, 10), new THREE.MeshStandardMaterial({ color: 0x2c3e50 }), 0, 1.15, 0.1);
      add(new THREE.SphereGeometry(0.17, 12, 10), new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.3 }), 0, 1.62, 0.05);
    } else {
      add(new THREE.CylinderGeometry(0.17, 0.2, 1.25, 10), m, 0, 0.75, 0);
      add(new THREE.SphereGeometry(0.15, 12, 10), new THREE.MeshStandardMaterial({ color: 0xe0b48a }), 0, 1.55, 0);
    }
    const box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), this.labelMat);
    g.add(box);
    return { g, body, box, lights, wheels, yaw: 0, spinF: 0, spinR: 0 };
  },
  place(a, o) {
    a.g.position.set(o.x, 0, -o.z);
    if (Math.hypot(o.vx, o.vz) > 0.3) a.yaw = Math.atan2(-o.vx, o.vz);
    a.body.rotation.y = a.yaw;
    a.box.scale.set(o.W, o.H, o.L); a.box.position.set(0, o.H / 2, 0);   // hop nhan dung kich thuoc truc thang trong gt_labels
    a.box.visible = $("#chkBox", V3.root).checked;
  },
  trail(tr, pts) {
    const arr = tr.line.geometry.attributes.position.array, n = Math.min(tr.n, pts.length);
    for (let k = 0; k < n; k++) { const p = pts[pts.length - n + k]; arr[k * 3] = p.x; arr[k * 3 + 1] = 0.05; arr[k * 3 + 2] = -p.z; }
    tr.line.geometry.attributes.position.needsUpdate = true; tr.line.geometry.setDrawRange(0, n);
  },
  render(st, dt) {
    if (!this.ok || !this.ego) return;
    this.place(this.ego, st.ego);
    this.ego.g.visible = this.cam !== "driver";   // camera nam trong xe minh
    st.objs.forEach((o, k) => this.acts[k] && this.place(this.acts[k], o));
    const lw = this.lidarOn() && P.v ? P.v.scenario_id + "/" + P.v.variant_id : null;
    if (lw !== this.lidWant) { this.lidWant = lw; this.ensureLidar(); }
    this.lidarStep(st);
    const pa_ = PH.at(st.t), E3 = this.ego;
    const dts = this.lastSimT === undefined ? 0 : Math.max(-0.2, Math.min(0.2, st.t - this.lastSimT)); this.lastSimT = st.t;
    if (E3.wheels.length) {   // banh quay theo toc do vanh banh cua engine (bo banh -> dung); than xe chui theo pitch
      const wf = pa_ && pa_.inside ? pa_.wRf : st.ego.speed, wr = pa_ && pa_.inside ? pa_.wRr : st.ego.speed, R = pa_ ? pa_.R : 0.31;
      E3.spinF -= wf / R * dts; E3.spinR -= wr / R * dts;
      E3.wheels.forEach((w) => { w.g.rotation.x = w.front ? E3.spinF : E3.spinR; });
      E3.body.rotation.x = -((pa_ && pa_.inside) ? pa_.pitch : 0) * Math.PI / 180;
    }
    if (this.skid) { const T = this.skid.userData.times; let k = 0; while (k < T.length && T[k] <= st.t) k++; this.skid.geometry.setDrawRange(0, k * 6); }
    if (this.ego.lights) this.ego.lights.emissiveIntensity = st.ego.decel > 0.2 ? 0.6 + Math.min(1, st.ego.decel / 8) * 2.4 : 0.1;
    const F = P.v.F.filter((f) => f.t <= st.t);
    this.trail(this.trailE, F.map((f) => f.ego)); this.trail(this.trailA, F.map((f) => f.objs[0]));
    const e = st.ego, a = st.objs[0];
    const pa = new THREE.Vector3(e.x, 0.9, -e.z), pb = new THREE.Vector3(a.x, 0.9, -a.z);
    this.gapLine.geometry.setFromPoints([pa, pb]); this.gapLine.computeLineDistances();
    const gc = st.gap <= 0 ? 0xff5d6c : st.gap < S.m.near_miss_gap_m ? 0xffc53d : 0xffffff;
    this.gapLine.material.color.setHex(gc);
    // camera
    const C = this.camera, ez = -e.z;
    if (this.cam === "chase") { C.position.lerp(new THREE.Vector3(e.x + 3.5, 6.5, ez + 13), 0.12); C.lookAt(e.x, 0.5, ez - 9); }
    else if (this.cam === "driver") { C.position.set(e.x, 1.1, ez - 0.4); C.lookAt(e.x, 1.1 - Math.tan(5 * Math.PI / 180) * 30, ez - 30); }
    else if (this.cam === "top") { C.position.lerp(new THREE.Vector3((e.x + a.x) / 2, 42, (ez - a.z) / 2 + 0.01), 0.12); C.lookAt((e.x + a.x) / 2, 0, (ez - a.z) / 2); }
    else this.controls.update();
    this.sun.position.set(e.x + 18, 30, ez + 12); this.sun.target.position.set(e.x, 0, ez - 6);
    if (this.rain.visible) {
      const p = this.rain.geometry.attributes.position.array;
      for (let i = 1; i < p.length; i += 3) { p[i] -= dt * 18; if (p[i] < 0) p[i] += 25; }
      this.rain.geometry.attributes.position.needsUpdate = true; this.rain.position.set(e.x, 0, ez - 10);
    }
    this.r.render(this.scene, C);
    // nhan khoang cach noi tren canh
    const mid = pa.clone().add(pb).multiplyScalar(0.5); mid.y = 1.6; mid.project(C);
    const tag = $("#gapTag", this.root), w = this.stage.clientWidth, h = this.stage.clientHeight;
    if (mid.z < 1 && Math.abs(mid.x) < 1 && Math.abs(mid.y) < 1) {
      tag.style.display = "block"; tag.style.left = ((mid.x + 1) / 2) * w + "px"; tag.style.top = ((1 - mid.y) / 2) * h + "px";
      tag.style.color = "#" + gc.toString(16).padStart(6, "0"); tag.textContent = st.gap <= 0 ? "CHẠM" : fmt(st.gap, 1) + " m";
    } else tag.style.display = "none";
  },
};

/* ---------------------------------------------------------------- HUD, thanh thoi gian */
function eventMarks(v) {
  const o = v.outcome, m = [{ t: o.t_onset_s, l: "bắt đầu", c: "#ff9f43" }];
  if (o.t_brake_s !== null && o.t_brake_s <= P.t1) m.push({ t: o.t_brake_s, l: "phanh", c: "#ff5d6c" });
  m.push({ t: o.t_conflict_s, l: o.outcome === "collision" ? "chạm" : "gần nhất", c: OUT[o.outcome].c });
  return m;
}
function drawMarks() {
  const box = $("#marks", V3.root); box.innerHTML = "";
  for (const [k, mk] of eventMarks(P.v).entries()) {
    const i = el("i", { "data-l": mk.l, class: "r" + (k % 2) }); i.style.left = ((mk.t - P.t0) / (P.t1 - P.t0)) * 100 + "%"; i.style.background = mk.c; box.appendChild(i);
  }
}
let lastFlag = "";
function updateHUD(st) {
  const o = P.v.outcome, hud = $("#hud", V3.root);
  hud.innerHTML = `<span>t</span><b>${fmt(st.t, 1)} s</b><span>xe mình</span><b>${fmt(st.ego.speed * 3.6, 0)} km/h</b>` +
    `<span>phanh</span><b style="color:${st.ego.decel > 0.2 ? "#ff5d6c" : "inherit"}">${fmt(st.ego.decel, 1)} m/s²</b>` +
    `<span>khoảng cách</span><b>${st.gap <= 0 ? "0" : fmt(st.gap, 2)} m</b><span>TTC</span><b>${st.ttc === null || st.ttc === undefined ? "–" : fmt(st.ttc, 1) + " s"}</b>`;
  let f = "";
  if (st.t >= Math.min(o.t_conflict_s, P.t1) - 0.01) f = o.outcome === "collision" ? `<span style="color:#ff5d6c">● Va chạm</span>` : `<span style="color:${OUT[o.outcome].c}">● ${OUT[o.outcome].vi}: gần nhất ${fmt(o.min_gap_m, 2)} m</span>`;
  else if (o.t_brake_s !== null && st.t >= o.t_brake_s) f = `<span style="color:#ff8a8a">● Xe mình phanh</span>`;
  else if (st.t >= o.t_onset_s) f = `<span style="color:#ffbf80">● ${TYPE_VI[scen().actor_type]} bắt đầu đi vào đường mình</span>`;
  const fl = $("#flag", V3.root);
  if (f !== lastFlag) { fl.innerHTML = f; lastFlag = f; }
  fl.classList.toggle("show", !!f);
  const sc = $("#scrub", V3.root); if (document.activeElement !== sc) sc.value = Math.round(((st.t - P.t0) / (P.t1 - P.t0)) * 1000);
  $("#btnPlay", V3.root).textContent = P.playing ? "❚❚" : "▶";
  if (!$("#frameJson").hidden && !P.playing) showFrameJson();
}
function bindControls() {
  const r = V3.root;
  $("#btnPlay", r).onclick = () => { P.playing = !P.playing; };
  $("#scrub", r).oninput = (e) => { P.t = P.t0 + (e.target.value / 1000) * (P.t1 - P.t0); P.playing = false; };
  const rates = [1, 0.5, 0.25];
  $("#btnRate", r).onclick = (e) => { P.rate = rates[(rates.indexOf(P.rate) + 1) % rates.length]; e.target.textContent = String(P.rate).replace(".", ",") + "×"; };
}

/* ---------------------------------------------------------------- tab 1: do tu camera dung yen (ho so vu viec) */
const C = {
  d: null, sid: null, rate: 1, show: { box: true, fit: true, chk: true },
  row(t) { const r = this.d.rows; return r[Math.max(0, Math.min(r.length - 1, Math.round(t * this.d.hz)))]; },
};
const COL = { ego: "#4c8dff", actor: "#ff9f43", gt: "#e7edf4", raw: "#ff5d6c", fit: "#3ddc97", chk: "#ffc53d" };
async function enterCase() {
  if (S.video) S.video.pause();
  const sc = scen(), media = $("#caseMedia");
  $$("video", media).forEach((v) => v.remove());
  if (C.sid !== S.sid) { C.d = await getJSON(`data/${S.sid}/case.json`); C.sid = S.sid; }
  const d = C.d;
  $("#caseNote").innerHTML = `<b>Clip tổng hợp có đáp án</b>: video dựng bằng máy từ một mô hình chuyển động độc lập với bộ sinh biến thể, nên biết chính xác xe ở đâu từng frame. Hộp 2D là detector giả lập (rung 1,5 px, mất 3% frame), chưa phải YOLO thật. Trang này cho thấy cách đo đúng tới đâu và <b>sai ở đâu</b>; không phải sai số ngoài đời.`;
  $("#caseTag").textContent = `${sc.clip_id} · ${sc.mechanism} · cắt ${fmt(d.clip_window_src_s[0], 2)}→${fmt(d.clip_window_src_s[1], 2)} s gốc`;
  const vd = el("video", { src: await videoURL(sc.video), playsinline: "", muted: "", loop: "" }); vd.muted = true; vd.playbackRate = C.rate;
  media.insertBefore(vd, $("#caseOv")); C.video = vd; S.video = vd; if (!S.still) vd.play().catch(() => {});
  $("#cPlay").onclick = () => { vd.paused ? vd.play() : vd.pause(); };
  $("#cScrub").oninput = (e) => { if (vd.duration) vd.currentTime = (e.target.value / 1000) * vd.duration; };
  $("#cRate").onclick = () => { C.rate = C.rate === 1 ? 0.5 : C.rate === 0.5 ? 0.25 : 1; vd.playbackRate = C.rate; $("#cRate").textContent = String(C.rate).replace(".", ",") + "×"; };
  $$("#caseChips input").forEach((i) => { i.checked = C.show[i.dataset.k]; i.onchange = () => { C.show[i.dataset.k] = i.checked; }; });
  $("#bevLegend").innerHTML = `<i class="sw" style="background:${COL.gt}"></i>đáp án <i class="sw" style="background:${COL.ego}"></i>xe mình đo <i class="sw" style="background:${COL.actor}"></i>${TYPE_VI[sc.actor_type] || "đối tượng"} đo <i class="sw" style="background:${COL.raw}"></i>chưa sửa điểm chạm đất <span class="muted">· vòng tròn: 50 m quanh camera, ngoài vòng không tin vị trí</span>`;
  drawCaseGap(); drawCaseCmp(sc); drawCaseSteps();
}
function drawCaseGap() {
  const d = C.d, R = d.rows, W = 900, H = 230, m = { l: 44, r: 16, t: 16, b: 26 }, T = R[R.length - 1].t;
  const X = (t) => m.l + (t / T) * (W - m.l - m.r), gmax = 12, Y = (g) => m.t + (H - m.t - m.b) * (1 - Math.min(g, gmax) / gmax);
  const path = (k) => { let s = "", pen = false; R.forEach((r) => { const g = r[k]; if (g === null || g === undefined) { pen = false; return; } s += (pen ? "L" : "M") + X(r.t).toFixed(1) + "," + Y(g).toFixed(1); pen = true; }); return s; };
  let g = "";
  for (const v of [0, 3, 6, 9, 12]) g += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#1d2733"/><text x="${m.l - 6}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
  for (let t = 0; t <= T; t++) g += `<text x="${X(t)}" y="${H - 6}" text-anchor="middle">${t}s</text>`;
  g += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(1)}" y2="${Y(1)}" stroke="#ffc53d" stroke-dasharray="4 4"/><text x="${W - m.r}" y="${Y(1) - 4}" text-anchor="end" style="fill:#ffc53d">1 m</text>`;
  const tr = d.truth, mc = d.machine.corrected;
  const vl = (t, c, l, y) => t === null || t === undefined ? "" : `<line x1="${X(t)}" x2="${X(t)}" y1="${m.t}" y2="${H - m.b}" stroke="${c}" stroke-dasharray="3 3"/><text x="${X(t) + 4}" y="${y}" style="fill:${c}">${l}</text>`;
  g += vl(tr.t_onset, "#ff9f43", "bắt đầu", m.t + 10) + vl(tr.t_brake, "#ff5d6c", "phanh", m.t + 24) + vl(tr.t_conflict, COL.gt, "gần nhất (đáp án)", m.t + 38) + vl(mc.t_conflict, COL.ego, "gần nhất (máy)", m.t + 52);
  g += `<path d="${path("gap_raw")}" fill="none" stroke="${COL.raw}" stroke-width="1.5" opacity=".75"/>`;
  g += `<path d="${path("gt_gap")}" fill="none" stroke="${COL.gt}" stroke-width="2" stroke-dasharray="6 4"/>`;
  g += `<path d="${path("gap")}" fill="none" stroke="${COL.ego}" stroke-width="2.4"/>`;
  g += `<line id="caseHead" x1="0" x2="0" y1="${m.t}" y2="${H - m.b}" stroke="#fff" opacity=".85"/>`;
  g += `<text x="${m.l}" y="${m.t - 4}">mét</text>`;
  $("#caseGap").innerHTML = g; C.gX = X;
  $("#gapLegend").innerHTML = `<i class="sw" style="background:${COL.ego}"></i>máy đo (đã sửa điểm chạm đất) <i class="sw" style="background:${COL.gt}"></i>đáp án <i class="sw" style="background:${COL.raw}"></i>chưa sửa <span class="muted">· nét đứt dọc: mốc giây đáp án và thời điểm gần nhất máy tính</span>`;
}
function drawCaseCmp(sc) {
  const d = C.d, tr = d.truth, mc = d.machine.corrected, mr = d.machine.raw, ng = d.nguong, ms = sc.measured || {};
  const ok = (b) => b ? `<span class="ok">✓</span>` : `<span class="no">✗</span>`;
  const OUTVI = (o) => OUT[o] ? badge(o) : o;
  $("#caseCmp").innerHTML = `<table><tr><th></th><th>Chưa sửa</th><th>Máy đo</th><th>Đáp án</th><th>Ngưỡng</th></tr>
   <tr><td>Khoảng cách nhỏ nhất</td><td class="num">${fmt(mr.min_gap_m, 2)} m</td><td class="num">${fmt(mc.min_gap_m, 2)} m</td><td class="num">${fmt(tr.min_gap_m, 2)} m</td><td class="small">${ok(Math.abs(mc.min_gap_m - tr.min_gap_m) <= ng.sai_so_khoang_cach_nho_nhat_m)} ± ${fmt(ng.sai_so_khoang_cach_nho_nhat_m, 2)} m</td></tr>
   <tr><td>Thời điểm gần nhất</td><td class="num">${fmt(mr.t_conflict, 2)} s</td><td class="num">${fmt(mc.t_conflict, 2)} s</td><td class="num">${fmt(tr.t_conflict, 2)} s</td><td class="small">${ok(Math.abs(mc.t_conflict - tr.t_conflict) <= ng.sai_so_t_conflict_s + 1e-9)} ± ${fmt(ng.sai_so_t_conflict_s, 2)} s</td></tr>
   <tr><td>Kết quả</td><td>${OUTVI(mr.outcome)}</td><td>${OUTVI(mc.outcome)}</td><td>${OUTVI(tr.outcome)}</td><td class="small">${ok(mc.outcome === tr.outcome)} phải trùng</td></tr>
   <tr><td>Tốc độ xe mình trước phanh</td><td class="muted">–</td><td class="num">${fmt(ms.ego_speed_kmh, 1)} km/h</td><td class="num">${fmt(tr.ego_speed_kmh, 1)} km/h</td><td class="small">${ok(Math.abs(ms.ego_speed_kmh - tr.ego_speed_kmh) / tr.ego_speed_kmh * 100 < ng.sai_so_toc_do_trung_vi_pct)} &lt; ${ng.sai_so_toc_do_trung_vi_pct}%</td></tr>
   <tr><td>Điểm kiểm tra homography</td><td class="muted">–</td><td class="num">${d.homography.check.map((c) => fmt(c.err_m, 2)).join(" · ")} m</td><td class="muted">đo trên bản đồ</td><td class="small">${ok(Math.max(...d.homography.check.map((c) => c.err_m)) < ng.homography_diem_kiem_tra_m)} &lt; ${fmt(ng.homography_diem_kiem_tra_m, 2)} m</td></tr></table>
   <p class="muted small" style="margin:10px 0 0">"Chưa sửa" lấy đáy hộp 2D làm điểm chạm đất. Đáy hộp nằm ở mép xe gần camera, nên xe bị kéo lại gần camera và hai xe trông như dính nhau: kết quả thành <b>va chạm</b> dù thật ra là suýt va. Sửa bằng cách lùi điểm chạm ra xa camera nửa thân xe theo tia nhìn.</p>`;
}
function drawCaseSteps() {
  const d = C.d, st = d.steps, n = st.filter((s) => s.ok).length;
  $("#caseScore").textContent = `${n}/${st.length} bước đạt · cả 3 clip ${d.total[0]}/${d.total[1]}`;
  $("#caseSteps").innerHTML = st.map((s) => `<li class="${s.ok ? "ok" : "no"}"><i>${s.ok ? "✓" : "✗"}</i><b>${s.step}</b><small>${s.detail}</small></li>`).join("");
}
function drawCase() {
  const d = C.d, vd = C.video; if (!d || !vd) return;
  const t = vd.currentTime || 0, r = C.row(t);
  // video overlay
  const cv = $("#caseOv"), dpr = Math.min(devicePixelRatio, 2), w = cv.clientWidth, h = cv.clientHeight;
  if (!w) return;
  if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
  const [IW, IH] = d.img_wh, s = Math.min(w / IW, h / IH), ox = (w - IW * s) / 2, oy = (h - IH * s) / 2, Q = (p) => [ox + p[0] * s, oy + p[1] * s];
  c.font = "600 11px JetBrains Mono, monospace"; c.lineWidth = 2;
  if (C.show.box) for (const role of ["ego", "actor"]) {
    const b = r.box[role]; if (!b) continue; const [x1, y1] = Q([b[0], b[1]]), [x2, y2] = Q([b[2], b[3]]);
    c.strokeStyle = COL[role]; c.strokeRect(x1, y1, x2 - x1, y2 - y1);
    c.fillStyle = COL[role]; c.fillText(role === "ego" ? "xe mình" : "đối tượng", x1, y1 - 4);
  }
  if (C.show.fit) for (const p of d.homography.fit) { const [x, y] = Q(p.px); c.fillStyle = COL.fit; c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); }
  if (C.show.chk) for (const p of d.homography.check) { const [x, y] = Q(p.px); c.strokeStyle = COL.chk; c.beginPath(); c.moveTo(x - 6, y - 6); c.lineTo(x + 6, y + 6); c.moveTo(x + 6, y - 6); c.lineTo(x - 6, y + 6); c.stroke(); c.fillStyle = COL.chk; c.fillText("sai " + fmt(p.err_m, 2) + " m", x + 8, y + 4); }
  c.fillStyle = "rgba(10,14,19,.72)"; c.fillRect(8, 8, 250, 40); c.fillStyle = "#e7edf4";
  c.fillText(`t ${fmt(t, 2)} s · cách ${r.gap === null ? "–" : fmt(r.gap, 2) + " m"}`, 16, 24);
  c.fillStyle = "#8b99a8"; c.fillText(r.v ? `xe mình ${fmt(r.v[0], 0)} km/h · đối tượng ${fmt(r.v[1], 0)} km/h` : "", 16, 40);
  // BEV: truc doc duong (y) nam ngang man hinh
  const bv = $("#caseBev"), bw = bv.clientWidth, bh = bv.clientHeight; if (!bw) return;
  if (bv.width !== Math.round(bw * dpr)) { bv.width = Math.round(bw * dpr); bv.height = Math.round(bh * dpr); }
  const b = bv.getContext("2d"); b.setTransform(dpr, 0, 0, dpr, 0, 0); b.clearRect(0, 0, bw, bh);
  if (!C.yr) { // chi ve vung tin duoc: trong ban kinh 50 m quanh camera (+ 8 m de)
    const cy = d.camera_xy[1], R0 = d.trust_radius_m + 8, ys = [cy];
    d.rows.forEach((q) => { for (const v of [q.gt, q.m]) if (v) for (const y of [v[1], v[3]]) if (y !== null && Math.abs(y - cy) <= R0) ys.push(y); });
    C.yr = [Math.min(...ys) - 3, Math.max(...ys) + 6]; }
  const [y0, y1] = C.yr, k = Math.min((bw - 20) / (y1 - y0), (bh - 20) / 24), cx = 10 + (bw - 20 - (y1 - y0) * k) / 2;
  const B = (x, y) => [cx + (y - y0) * k, bh / 2 + x * k];
  b.fillStyle = "#262c33"; b.fillRect(0, bh / 2 - 5.25 * k, bw, 10.5 * k);
  b.strokeStyle = "#cfd6dd"; b.setLineDash([3 * k, 6 * k]); b.lineWidth = 1;
  for (const lx of [-1.75, 1.75]) { b.beginPath(); b.moveTo(0, bh / 2 + lx * k); b.lineTo(bw, bh / 2 + lx * k); b.stroke(); }
  b.setLineDash([]);
  const [camX, camY] = B(d.camera_xy[0], d.camera_xy[1]);
  b.strokeStyle = "rgba(58,209,230,.35)"; b.beginPath(); b.arc(camX, camY, d.trust_radius_m * k, 0, 7); b.stroke();
  b.fillStyle = "#3ad1e6"; b.beginPath(); b.moveTo(camX, camY - 7); b.lineTo(camX - 6, camY + 5); b.lineTo(camX + 6, camY + 5); b.fill();
  b.font = "600 11px JetBrains Mono, monospace"; b.fillText("camera", camX + 8, camY + 4);
  const upto = d.rows.filter((q) => q.t <= t + 1e-6);
  const trail = (key, i, col, dash, alpha) => { b.strokeStyle = col; b.globalAlpha = alpha; b.lineWidth = 2; b.setLineDash(dash); b.beginPath(); let pen = false; for (const q of upto) { const v = q[key]; if (!v || v[i] === null) { pen = false; continue; } const [x, y] = B(v[i], v[i + 1]); pen ? b.lineTo(x, y) : b.moveTo(x, y); pen = true; } b.stroke(); b.setLineDash([]); b.globalAlpha = 1; };
  trail("gt", 0, COL.gt, [5, 4], 0.8); trail("gt", 2, COL.gt, [5, 4], 0.8);
  trail("m_raw", 0, COL.raw, [], 0.5); trail("m_raw", 2, COL.raw, [], 0.5);
  trail("m", 0, COL.ego, [], 1); trail("m", 2, COL.actor, [], 1);
  const dot = (v, i, col, rad) => { if (!v || v[i] === null) return; const [x, y] = B(v[i], v[i + 1]); b.fillStyle = col; b.beginPath(); b.arc(x, y, rad, 0, 7); b.fill(); };
  dot(r.gt, 0, COL.gt, 3); dot(r.gt, 2, COL.gt, 3); dot(r.m, 0, COL.ego, 5); dot(r.m, 2, COL.actor, 5);
  b.fillStyle = "#e7edf4"; b.fillText(`t ${fmt(t, 2)} s`, 10, 16);
  // playhead + scrub
  const hd = $("#caseHead"); if (hd && C.gX) { const x = C.gX(t); hd.setAttribute("x1", x); hd.setAttribute("x2", x); }
  const sc = $("#cScrub"); if (sc && document.activeElement !== sc && vd.duration) sc.value = Math.round((t / vd.duration) * 1000);
  $("#cPlay").textContent = vd.paused ? "▶" : "❚❚";
}

/* ---------------------------------------------------------------- tab 3: xuong bien the */
const keyOf = (id) => id.split("_")[0];
function pairs(rows) { const g = {}; for (const r of rows) (g[keyOf(r.id)] = g[keyOf(r.id)] || {})[r.brake_mode] = r; return Object.values(g); }
function passFilter(p) {
  const f = S.filt, a = p.abs || p.locked;
  if (f.weather !== "all" && a.weather !== f.weather) return false;
  if (f.flip && !(p.abs && p.locked && p.abs.outcome !== p.locked.outcome)) return false;
  return true;
}
function buildFilters() {
  const rows = S.rows[S.sid], hasWet = rows.some((r) => r.weather === "wet"), flips = pairs(rows).filter((p) => p.abs && p.locked && p.abs.outcome !== p.locked.outcome).length;
  const seg = (name, opts) => `<div class="seg" data-f="${name}">${opts.map(([v, l]) => `<button data-v="${v}" class="${S.filt[name] === v ? "on" : ""}">${l}</button>`).join("")}</div>`;
  $("#filters").innerHTML = (hasWet ? seg("weather", [["all", "Mọi mặt đường"], ["dry", "Khô"], ["wet", "Ướt"]]) : "") +
    seg("brake", [["all", "ABS + bó"], ["abs", "ABS"], ["locked", "Bánh bó"]]) +
    `<label class="togg"><input type="checkbox" id="fKept" ${S.filt.kept ? "checked" : ""}> Chỉ biến thể khớp số giây cảnh gốc</label>` +
    (!flips ? "" : `<label class="togg"><input type="checkbox" id="fFlip" ${S.filt.flip ? "checked" : ""}> Chỉ tình huống đổi phanh là đổi kết quả (${flips})</label>`);
  $$("#filters .seg").forEach((sg) => $$("button", sg).forEach((b) => b.onclick = () => { S.filt[sg.dataset.f] = b.dataset.v; buildFilters(); drawScatter(); }));
  $("#fKept").onchange = (e) => { S.filt.kept = e.target.checked; drawScatter(); };
  if (flips) $("#fFlip").onchange = (e) => { S.filt.flip = e.target.checked; drawScatter(); };
}
function drawScatter() {
  const rows = S.rows[S.sid], svg = $("#scatter"), W = 600, H = 400, m = { l: 46, r: 14, t: 12, b: 38 };
  const xs = rows.map((r) => r.ego_speed_kmh), ys = rows.map((r) => r.reaction_time_s);
  const pad = (a, b) => [a - (b - a) * 0.06 - 0.01, b + (b - a) * 0.06 + 0.01];
  const [x0, x1] = pad(Math.min(...xs), Math.max(...xs)), [y0, y1] = pad(Math.min(...ys), Math.max(...ys));
  const X = (v) => m.l + ((v - x0) / (x1 - x0)) * (W - m.l - m.r), Y = (v) => H - m.b - ((v - y0) / (y1 - y0)) * (H - m.t - m.b);
  let g = "";
  for (let k = 0; k <= 4; k++) { const xv = x0 + ((x1 - x0) * k) / 4, yv = y0 + ((y1 - y0) * k) / 4;
    g += `<line x1="${X(xv)}" x2="${X(xv)}" y1="${m.t}" y2="${H - m.b}" stroke="#1d2733"/><text x="${X(xv)}" y="${H - m.b + 15}" text-anchor="middle">${fmt(xv, 0)}</text>`;
    g += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(yv)}" y2="${Y(yv)}" stroke="#1d2733"/><text x="${m.l - 6}" y="${Y(yv) + 4}" text-anchor="end">${fmt(yv, 2)}</text>`; }
  g += `<text x="${(W + m.l) / 2}" y="${H - 6}" text-anchor="middle">tốc độ xe mình (km/h)</text><text transform="translate(12 ${(H - m.b) / 2}) rotate(-90)" text-anchor="middle">thời gian phản ứng (s)</text>`;
  const sel = S.studio.vid, r0 = 6.5, vis = [];
  for (const p of pairs(rows)) {
    if (!passFilter(p)) continue;
    const a = p.abs || p.locked, cx = X(a.ego_speed_kmh), cy = Y(a.reaction_time_s);
    for (const [mode, half] of [["abs", 0], ["locked", 1]]) {
      const r = p[mode]; if (!r) continue;
      const dim = (S.filt.brake !== "all" && S.filt.brake !== mode) || (S.filt.kept && !r.matches_clip_timing);
      const sweep = half === 0 ? `M${cx},${cy - r0} A${r0},${r0} 0 0 0 ${cx},${cy + r0} Z` : `M${cx},${cy - r0} A${r0},${r0} 0 0 1 ${cx},${cy + r0} Z`;
      g += `<path class="pt" data-id="${r.id}" d="${sweep}" fill="${OUT[r.outcome].c}" opacity="${dim ? 0.12 : 0.92}" ${r.weather === "wet" ? 'stroke="#9fc6e8" stroke-width="1"' : ""}><title>${r.id} · ${OUT[r.outcome].vi} · gần nhất ${fmt(r.min_gap_m, 2)} m · ${r.weather === "wet" ? "ướt" : "khô"}</title></path>`;
      if (!dim) vis.push(r);
    }
    if (sel && (sel === (p.abs && p.abs.id) || sel === (p.locked && p.locked.id))) g += `<circle cx="${cx}" cy="${cy}" r="${r0 + 4}" fill="none" stroke="#fff" stroke-width="2"/>`;
  }
  svg.innerHTML = g;
  $$("#scatter .pt").forEach((p) => p.onclick = () => selectVariant(p.dataset.id));
  const c = { collision: 0, near_miss: 0, safe: 0 }; vis.forEach((r) => c[r.outcome]++);
  const n = vis.length || 1;
  $("#distBar").innerHTML = ["collision", "near_miss", "safe"].map((k) => `<div style="flex:${c[k]};background:${OUT[k].c}" title="${OUT[k].vi}">${c[k] / n > 0.12 ? OUT[k].vi + " " + c[k] : c[k] || ""}</div>`).join("");
}
function buildSliders() {
  const rows = S.rows[S.sid], rg = (k) => [Math.min(...rows.map((r) => r[k])), Math.max(...rows.map((r) => r[k]))];
  const [sa, sb] = rg("ego_speed_kmh"), [ra, rb] = rg("reaction_time_s");
  const cur = rows.find((r) => r.id === S.studio.vid) || rows[0];
  $("#sliders").innerHTML = `<div class="sl"><label>Tốc độ xe mình <b id="lSp">${fmt(cur.ego_speed_kmh, 0)} km/h</b></label><input id="sSp" type="range" min="${sa}" max="${sb}" step="0.5" value="${cur.ego_speed_kmh}"></div>
   <div class="sl"><label>Thời gian phản ứng <b id="lRt">${fmt(cur.reaction_time_s, 2)} s</b></label><input id="sRt" type="range" min="${ra}" max="${rb}" step="0.01" value="${cur.reaction_time_s}"></div>`;
  const go = () => {
    const sp = +$("#sSp").value, rt = +$("#sRt").value; $("#lSp").textContent = fmt(sp, 0) + " km/h"; $("#lRt").textContent = fmt(rt, 2) + " s";
    const mode = S.filt.brake === "locked" ? "locked" : S.filt.brake === "abs" ? "abs" : (rows.find((r) => r.id === S.studio.vid) || {}).brake_mode || "abs";
    const pool = rows.filter((r) => r.brake_mode === mode && (S.filt.weather === "all" || r.weather === S.filt.weather));
    const d = (r) => ((r.ego_speed_kmh - sp) / (sb - sa || 1)) ** 2 + ((r.reaction_time_s - rt) / (rb - ra || 1)) ** 2;
    const best = pool.sort((a, b) => d(a) - d(b))[0];
    if (best && best.id !== S.studio.vid) selectVariant(best.id, true);
  };
  $("#sSp").oninput = go; $("#sRt").oninput = go;
}
async function selectVariant(id, fromSlider) {
  S.studio.vid = id;
  const v = await loadVariant(S.sid, id);
  if (S.studio.vid !== id) return;
  if (S.tab === "studio") P.load(v); else S.studio.pending = v;
  drawScatter(); drawVInfo(v);
  if (!fromSlider) buildSliders();
}
function drawVInfo(v) {
  const p = v.params, o = v.outcome, sc = scen();
  $("#vTitle").textContent = `Tình huống ${v.variant_id.replace("_abs", " · ABS").replace("_locked", " · bánh bó")}`;
  $("#vBadge").innerHTML = badge(o.outcome);
  const kv = (k, val) => `<div class="kv"><span>${k}</span><b>${val}</b></div>`;
  $("#vInfo").innerHTML = kv("Kết quả", `<span style="color:${OUT[o.outcome].c}">${OUT[o.outcome].vi}</span>`) + kv("Khoảng cách nhỏ nhất", fmt(o.min_gap_m, 2) + " m") +
    kv("Bắt đầu → gần nhất", fmt(o.onset_to_conflict_s, 2) + " s " + (o.matches_clip_timing ? "✓" : "")) + kv("Phanh", o.brake_mode === "abs" ? "ABS" : "Bánh bó") +
    kv("Xe mình", fmt(p.ego_speed_kmh, 1) + " km/h") + kv(TYPE_VI[sc.actor_type], fmt(p.actor_speed_kmh_effective ?? p.actor_speed_kmh, 1) + " km/h") +
    kv("Phản ứng", fmt(p.reaction_time_s, 2) + " s") + kv("Trễ áp suất phanh", fmt(p.brake_delay_s, 2) + " s") +
    kv("Mặt đường", (p.weather === "wet" ? "Ướt" : "Khô") + " · μ " + fmt(p.mu, 2)) + kv("Số frame nhãn", v.frames.length + " × 10 Hz");
}
function showFrameJson() { const st = P.state(); $("#frameJson").textContent = JSON.stringify(P.v.frames[Math.min(st.i, P.v.frames.length - 1)], null, 1); }
function bindStudioButtons() {
  $("#btnLidar").onclick = () => { $("#chkLidar", V3.root).checked = true; selectVariant(scen().lidar); };
  $("#btnPair").onclick = () => { const id = S.studio.vid; if (!id) return; const other = id.endsWith("_abs") ? id.replace("_abs", "_locked") : id.replace("_locked", "_abs"); if (S.rows[S.sid].some((r) => r.id === other)) selectVariant(other); };
  $("#btnDownload").onclick = async () => {
    const v = await loadVariant(S.sid, S.studio.vid);
    const blob = new Blob([JSON.stringify({ scenario_id: v.scenario_id, variant_id: v.variant_id, params: v.params, outcome: v.outcome, labels: v.frames }, null, 1)], { type: "application/json" });
    const a = el("a", { href: URL.createObjectURL(blob), download: `${v.scenario_id}_${v.variant_id}_labels.json` }); document.body.appendChild(a); a.click(); a.remove();
  };
  $("#btnFrame").onclick = () => { const pre = $("#frameJson"); pre.hidden = !pre.hidden; if (!pre.hidden) { P.playing = false; showFrameJson(); } };
}
async function enterStudio() {
  V3.mount($("#host-studio")); if (S.video) S.video.pause();
  if (!S.studio.vid || !S.rows[S.sid].some((r) => r.id === S.studio.vid)) S.studio.vid = scen().lidar;
  buildFilters(); buildSliders();
  const v = await loadVariant(S.sid, S.studio.vid);
  P.load(v); drawScatter(); drawVInfo(v);
}

/* ---------------------------------------------------------------- khung chung */
/* ---------------------------------------------------------------- engine vat ly: panel + dong ho chung */
const PH = {
  ph: null, W: 300, H: 150,
  mount(parent) { const c = $("#physCard"); if (c && c.parentNode !== parent) parent.appendChild(c); },
  pj(s) { const [B, C, E] = this.ph.pacejka, Bs = B * s; return Math.sin(C * Math.atan(Bs - E * (Bs - Math.atan(Bs)))); },
  idx(t) { const p = this.ph; return Math.max(0, Math.min(p.v.length - 1, Math.round((t - p.t0) / p.dt))); },
  build(v) {
    const card = $("#physCard"); this.ph = v && v.phys; if (!card) return;
    card.hidden = !this.ph; if (!this.ph) return;
    const p = this.ph, n = p.v.length, T = (i) => p.t0 + i * p.dt, t1 = T(n - 1);
    p.Tsum = p.T_f.map((x, i) => x + p.T_r[i]);
    let sStar = 0, best = 0; for (let s = 0.01; s < 1; s += 0.005) { const f = this.pj(s); if (f > best) { best = f; sStar = s; } }
    p.sStar = sStar; p.slide = this.pj(1);
    const W = this.W, H = this.H, L = 34, Rm = 8, Tp = 10, Bm = 22;
    const X = (t) => L + (t - p.t0) / Math.max(1e-6, t1 - p.t0) * (W - L - Rm);
    const mk = (title, series, yMax, yLab, extra = "") => {
      const Y = (y) => H - Bm - (y / yMax) * (H - Bm - Tp);
      const path = (arr, k = 1) => arr.map((y, i) => `${i ? "L" : "M"}${X(T(i)).toFixed(1)},${Y(Math.max(0, Math.min(yMax, y * k))).toFixed(1)}`).join("");
      const ticks = [0, yMax / 2, yMax].map((y) => `<line x1="${L}" x2="${W - Rm}" y1="${Y(y)}" y2="${Y(y)}" stroke="#243040"/><text x="${L - 4}" y="${Y(y) + 3}" fill="#5d6b7a" font-size="9" text-anchor="end">${fmt(y, yMax < 2 ? 1 : 0)}</text>`).join("");
      const xt = []; for (let t = Math.ceil(p.t0); t <= t1; t += 1) xt.push(`<text x="${X(t)}" y="${H - 8}" fill="#5d6b7a" font-size="9" text-anchor="middle">${t}s</text>`);
      const bw = (X(T(1)) - X(T(0)) + 0.3).toFixed(2);
      const absBand = p.abs.map((a, i) => a ? `<rect x="${X(T(i)).toFixed(1)}" y="${Tp}" width="${bw}" height="${H - Bm - Tp}" fill="#ffc53d" opacity=".08"/>` : "").join("");
      const sv = series.map((s) => `<path d="${path(s.a, s.k)}" fill="none" stroke="${s.c}" stroke-width="${s.w || 1.6}" ${s.dash ? `stroke-dasharray="${s.dash}"` : ""}/>`).join("");
      const leg = series.map((s, j) => `<g transform="translate(${L + 4 + j * 82},${Tp + 2})"><rect width="10" height="3" y="3" fill="${s.c}"/><text x="13" y="8" fill="#8b99a8" font-size="9">${s.n}</text></g>`).join("");
      const ex = extra.replace(/\{Y:([\d.]+)\}/g, (_, y) => Y(+y).toFixed(1));
      return `<figure><figcaption>${title}</figcaption><svg viewBox="0 0 ${W} ${H}">${absBand}${ticks}${xt.join("")}${ex}${sv}${leg}<text x="${W - Rm}" y="${Tp + 26}" fill="#5d6b7a" font-size="9" text-anchor="end">${yLab}</text><line class="phHead" x1="0" x2="0" y1="${Tp}" y2="${H - Bm}" stroke="#fff" stroke-width="1"/></svg></figure>`;
    };
    const vmax = Math.ceil(Math.max(...p.v) * 3.6 / 10) * 10 || 10;
    const Tmax = Math.ceil(Math.max(...p.T_dem, 0.1) * 1.1);
    const gmax = Math.max(1, Math.ceil(p.mu_peak * 10 + 1) / 10);
    const band = (p.abs_band[1] - p.abs_band[0]) * (H - Bm - Tp);
    $("#physCharts").innerHTML =
      mk("① Tốc độ xe và tốc độ vành bánh: bánh bó thì vành = 0 dù xe còn chạy", [
        { n: "xe", a: p.v, k: 3.6, c: "#e7edf4", w: 2 }, { n: "vành trước", a: p.wR_f, k: 3.6, c: "#3ad1e6" }, { n: "vành sau", a: p.wR_r, k: 3.6, c: "#ff9f43", dash: "4 3" }], vmax, "km/h") +
      mk("② Mô men phanh: chân đạp và bánh nhận (nền vàng = ABS đang cắt bớt)", [
        { n: "chân đạp", a: p.T_dem, c: "#e7edf4", dash: "4 3" }, { n: "bánh nhận", a: p.Tsum, c: "#ff5d6c", w: 2 }], Tmax, "kN·m") +
      mk(`③ Độ trượt bánh: ABS giữ ${fmt(p.abs_band[0], 2)}–${fmt(p.abs_band[1], 2)}, đỉnh ma sát ${fmt(sStar, 2)}, bó = 1`, [
        { n: "trước", a: p.slip_f, c: "#3ad1e6", w: 2 }, { n: "sau", a: p.slip_r, c: "#ff9f43", dash: "4 3" }], 1,
        "độ trượt", `<rect x="${L}" width="${W - L - Rm}" y="{Y:${p.abs_band[1]}}" height="${band}" fill="#3ddc97" opacity=".12"/>`) +
      mk(`④ Gia tốc hãm: trần μ·g = ${fmt(p.mu_peak, 2)} g, trượt hẳn ≈ ${fmt(p.mu_peak * p.slide, 2)} g`, [
        { n: "hãm (g)", a: p.ax_g.map((x) => -x), c: "#ffc53d", w: 2 }], gmax, "g",
        `<line x1="${L}" x2="${W - Rm}" y1="{Y:${p.mu_peak}}" y2="{Y:${p.mu_peak}}" stroke="#3ddc97" stroke-dasharray="3 3"/><line x1="${L}" x2="${W - Rm}" y1="{Y:${(p.mu_peak * p.slide).toFixed(3)}}" y2="{Y:${(p.mu_peak * p.slide).toFixed(3)}}" stroke="#ff5d6c" stroke-dasharray="3 3"/>`);
    // duong cong Pacejka
    const cw = 300, ch = 170, cl = 30, cb = 24, ct = 10, cr = 10;
    this.cx = (s) => cl + s * (cw - cl - cr); this.cy = (f) => ch - cb - f * (ch - cb - ct);
    let d = ""; for (let s = 0; s <= 1.0001; s += 0.01) d += `${s ? "L" : "M"}${this.cx(s).toFixed(1)},${this.cy(this.pj(s)).toFixed(1)}`;
    const grid = [0, 0.5, 1].map((f) => `<line x1="${cl}" x2="${cw - cr}" y1="${this.cy(f)}" y2="${this.cy(f)}" stroke="#243040"/><text x="${cl - 4}" y="${this.cy(f) + 3}" fill="#5d6b7a" font-size="9" text-anchor="end">${fmt(f, 1)}</text>`).join("");
    const xl = [0, 0.25, 0.5, 0.75, 1].map((s) => `<text x="${this.cx(s)}" y="${ch - 8}" fill="#5d6b7a" font-size="9" text-anchor="middle">${fmt(s, 2)}</text>`).join("");
    $("#pjCurve").innerHTML = `<rect x="${this.cx(p.abs_band[0])}" y="${ct}" width="${this.cx(p.abs_band[1]) - this.cx(p.abs_band[0])}" height="${ch - cb - ct}" fill="#3ddc97" opacity=".12"/>` +
      `<text x="${this.cx((p.abs_band[0] + p.abs_band[1]) / 2)}" y="${ct + 10}" fill="#3ddc97" font-size="9" text-anchor="middle">ABS</text>` + grid + xl +
      `<text x="${cw - cr}" y="${ch - cb - 4}" fill="#5d6b7a" font-size="9" text-anchor="end">độ trượt (1 = bó)</text>` +
      `<text x="${cl + 4}" y="${ct + 24}" fill="#5d6b7a" font-size="9">lực / (μ·tải)</text>` +
      `<path d="${d}" fill="none" stroke="#8b99a8" stroke-width="1.6"/><circle cx="${this.cx(sStar)}" cy="${this.cy(1)}" r="2.5" fill="#8b99a8"/>` +
      `<circle id="pjR" r="5" fill="#ff9f43" stroke="#0a0e13"/><circle id="pjF" r="6" fill="#3ad1e6" stroke="#0a0e13"/>`;
    $("#physNote").innerHTML = `Mô hình 2 trục, lốp Pacejka (B ${p.pacejka[0]}, C ${p.pacejka[1]}, E ${p.pacejka[2]}), dồn tải, ABS điều áp lý tưởng theo độ trượt, cản lăn + gió; xe ${p.m} kg. 25/25 bài tự kiểm đạt: khớp lời giải đóng, mức hãm trung bình nằm trong khoảng đo công bố (SAE 2023, NHTSA). Tham số tham khảo ô tô con, <b>chưa kiểm bằng xe thật</b>. Góc chúi chỉ để hiển thị. Xe máy / người đi bộ vẫn chạy theo động học (chưa có engine).`;
    this.lastI = -1;
  },
  update(t) {
    const p = this.ph; if (!p) return;
    const t1 = p.t0 + (p.v.length - 1) * p.dt, X = (tt) => 34 + (tt - p.t0) / Math.max(1e-6, t1 - p.t0) * (this.W - 42);
    const xh = X(Math.max(p.t0, Math.min(t1, t)));
    $$("#physCharts .phHead").forEach((l) => { l.setAttribute("x1", xh); l.setAttribute("x2", xh); l.style.opacity = t < p.t0 || t > t1 ? 0.25 : 1; });
    const i = this.idx(t); if (i === this.lastI) return; this.lastI = i;
    const nf = p.Fz_f[i] > 0 ? Math.min(1, Math.abs(p.Fx_f[i]) / (p.mu_peak * p.Fz_f[i])) : 0;
    const nr = p.Fz_r[i] > 0 ? Math.min(1, Math.abs(p.Fx_r[i]) / (p.mu_peak * p.Fz_r[i])) : 0;
    const f = $("#pjF"), r = $("#pjR");
    if (f) { f.setAttribute("cx", this.cx(p.slip_f[i])); f.setAttribute("cy", this.cy(nf)); r.setAttribute("cx", this.cx(p.slip_r[i])); r.setAttribute("cy", this.cy(nr)); }
    const lock = p.slip_f[i] > 0.9, lamp = $("#absLamp");
    lamp.className = "abs-lamp" + (lock ? " lock" : p.abs[i] ? " on" : ""); lamp.textContent = lock ? "BÓ BÁNH" : "ABS";
    const kv = (k, v) => `<div><span>${k}</span><b>${v}</b></div>`;
    const Fb = -(p.Fx_f[i] + p.Fx_r[i]);
    $("#physNums").innerHTML = kv("Xe", fmt(p.v[i] * 3.6, 1) + " km/h") + kv("Vành trước", fmt(p.wR_f[i] * 3.6, 1) + " km/h") +
      kv("Trượt trước", fmt(p.slip_f[i] * 100, 0) + " %") + kv("Trượt sau", fmt(p.slip_r[i] * 100, 0) + " %") +
      kv("Hãm", fmt(-p.ax_g[i], 2) + " g") + kv("μ dùng/đỉnh", fmt(p.mu_used[i], 2) + " / " + fmt(p.mu_peak, 2)) +
      kv("Lực hãm", fmt(Math.max(0, Fb), 1) + " kN") + kv("Chúi đầu", fmt(p.pitch[i], 1) + "°") +
      kv("Chân đạp", fmt(p.T_dem[i], 2) + " kN·m") + kv("Bánh nhận", fmt(p.Tsum[i], 2) + " kN·m");
    const tot = p.Fz_f[i] + p.Fz_r[i] || 1, st0f = p.Fz_f[0] / ((p.Fz_f[0] + p.Fz_r[0]) || 1);
    $("#loadBars").innerHTML = [["Trục trước", p.Fz_f[i]], ["Trục sau", p.Fz_r[i]]].map(([nm, fz]) =>
      `<div class="lb"><span>${nm}</span><div class="bar"><i style="width:${(fz / tot * 100).toFixed(1)}%"></i></div><b>${fmt(fz, 1)} kN</b></div>`).join("") +
      `<div class="muted small">Chưa phanh: trục trước gánh ${fmt(st0f * 100, 0)}% · lúc này ${fmt(p.Fz_f[i] / tot * 100, 0)}%</div>`;
  },
  // trang thai cho canh 3D: quay banh, chui dau, vet phanh
  at(t) { const p = this.ph; if (!p) return null; const i = this.idx(t); return { wRf: p.wR_f[i], wRr: p.wR_r[i], pitch: p.pitch[i], sf: p.slip_f[i], sr: p.slip_r[i], R: p.R, inside: t >= p.t0 }; },
};

function onVariantLoaded() {
  lastFlag = "";
  if (S.tab !== "studio") return;
  const has = V3.hasLidar(), c = $("#chkLidar", V3.root); c.disabled = !has; c.parentNode.classList.toggle("off", !has); $("#btnLidar").hidden = has;
  V3.lidWant = undefined; PH.build(P.v); drawMarks(); if (V3.ok) V3.build(P.v, scen());
}
async function setTab(t) {
  S.tab = t;
  $$(".tabs button").forEach((b) => { b.classList.toggle("on", b.dataset.tab === t); b.setAttribute("aria-selected", b.dataset.tab === t); });
  for (const k of ["studio", "case"]) $("#tab-" + k).hidden = k !== t;
  if (t !== "case" && C.video) { C.video.pause(); C.video = null; }
  await (t === "case" ? enterCase() : enterStudio());
}
async function setScenario(sid) {
  if (!S.rows[sid]) S.rows[sid] = await getJSON(`data/${sid}/variants.json`);   // tai xong moi doi S.sid (bam tab som khong loi)
  S.sid = sid; S.studio = {}; S.filt.flip = false; C.yr = null;
  $$("#scenPicker button").forEach((b) => b.classList.toggle("on", b.dataset.sid === sid));
  drawCounters(); await setTab(S.tab);
}
function drawCounters() {
  const sc = scen();
  const anim = (elx, to, d = 0) => { const t0 = performance.now(); const f = (now) => { const u = Math.min(1, (now - t0) / 700); elx.textContent = (to * (1 - (1 - u) ** 3)).toFixed(d).replace(".", ","); if (u < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  $("#counters").innerHTML = `<div class="ctr"><b>1</b><span>cảnh dựng bằng máy</span></div><div class="ctr arrow">→</div>
   <div class="ctr"><b id="cV">0</b><span>biến thể có nhãn</span></div><div class="ctr"><b id="cF">0</b><span>frame nhãn 3D · 10 Hz</span></div>
   <div class="ctr"><b id="cK">0</b><span>khớp số giây với cảnh gốc</span></div>
   <div class="ctr-note">Sinh bằng engine phanh và LiDAR mô phỏng tự viết (NumPy).</div>`;
  anim($("#cV"), sc.n_variants); anim($("#cF"), sc.n_frames); anim($("#cK"), sc.n_kept);
}
let lastT = performance.now();
function loop(now) {
  const dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
  if (P.v) {
    P.tick(dt);
    const st = P.state();
    if (S.tab === "studio") { V3.render(st, dt); updateHUD(st); PH.update(st.t); }
  }
  if (S.tab === "case") drawCase();
  requestAnimationFrame(loop);
}
async function main() {
  try { S.m = await getJSON("data/manifest.json"); }
  catch (e) { const b = $("#banner"); b.textContent = "Không tải được dữ liệu. Thử tải lại trang."; b.classList.add("err"); return; }
  $("#scenPicker").innerHTML = S.m.scenarios.map((s, k) => `<button data-sid="${s.scenario_id}" role="radio"><i>${k + 1}</i>${s.title}</button>`).join("");
  $$("#scenPicker button").forEach((b) => b.onclick = () => setScenario(b.dataset.sid));
  $$(".tabs button").forEach((b) => b.onclick = () => setTab(b.dataset.tab));
  V3.init(); bindControls(); bindStudioButtons();
  $("#chkLidar", V3.root).checked = !(navigator.connection && navigator.connection.saveData) && innerWidth > 700;   // 3 MB, so opt-in on phones
  requestAnimationFrame(loop);
  await setScenario(S.m.scenarios[0].scenario_id);
}
main();
