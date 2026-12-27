"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Minus, Pause, Play, Plus, RotateCcw } from "lucide-react";
import { MIN_POINTS, typeColor, type SceneMeta, type View, type Viewer } from "@/lib/lidar/viewer";
import { cn } from "@/lib/utils";
import { RegMarks } from "./primitives";

const views: { id: View; label: string }[] = [
  { id: "scene", label: "Street" },
  { id: "sweep", label: "One sweep" },
  { id: "labels", label: "Labels" },
];
const TOUR_MS = 8500;
const plural: Record<string, string> = { car: "cars", van: "vans", motorbike: "motorbikes", pedestrian: "pedestrians" };

const control =
  "inline-flex size-11 items-center justify-center text-ink-3 transition-colors hover:bg-panel-2 hover:text-ink";

/**
 * Interactive point cloud in the site's own figure frame. Always dark, like the tools it
 * borrows from, on both themes. Until someone touches it, it walks through its three views.
 */
export function LidarViewer({ fig, start = "scene", className }: { fig: string; start?: View; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tags = useRef<HTMLDivElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const [state, setState] = useState<"poster" | "live" | "failed">("poster");
  const [meta, setMeta] = useState<SceneMeta | null>(null);
  const [view, setView] = useState<View>(start);
  const [focus, setFocus] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const [still, setStill] = useState(false);
  const [seen, setSeen] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const el = wrap.current!;
    const cv = canvas.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let gone = false;
    let stop = () => {};
    const load = async () => {
      const { createViewer } = await import("@/lib/lidar/viewer");
      if (gone) return;
      const phone = matchMedia("(max-width: 767px)").matches;
      const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      const v = createViewer(cv, {
        view: start,
        still: reduce,
        detail: !phone && !save,
        maxDpr: 2,
        tags: tags.current!,
        onReady: (m) => {
          setMeta(m);
          setState("live");
          setStill(reduce);
        },
        onFail: () => setState("failed"),
        onFocus: setFocus,
      });
      viewer.current = v;
      (cv as HTMLCanvasElement & { viewer?: Viewer }).viewer = v; // for the poster script
      const io = new IntersectionObserver(
        ([e]) => {
          v.setVisible(e.isIntersecting && !document.hidden);
          setSeen(e.intersectionRatio > 0.45);
        },
        { threshold: [0, 0.45, 0.5] },
      );
      io.observe(el);
      const ro = new ResizeObserver(() => v.resize());
      ro.observe(el);
      const tab = () => {
        const r = el.getBoundingClientRect();
        v.setVisible(!document.hidden && r.bottom > 0 && r.top < innerHeight);
      };
      document.addEventListener("visibilitychange", tab);
      stop = () => {
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", tab);
        v.destroy();
        viewer.current = null;
      };
    };
    // The data is fetched only when the figure is about to come into view.
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        void load();
      },
      { rootMargin: "500px 0px" },
    );
    near.observe(el);
    return () => {
      gone = true;
      near.disconnect();
      stop();
    };
  }, [start]);

  const show = useCallback((v: View) => {
    setView(v);
    viewer.current?.setView(v);
  }, []);

  const touring = state === "live" && playing && !touched && !still && seen;
  useEffect(() => {
    if (!touring) return;
    const t = window.setTimeout(() => show(views[(views.findIndex((v) => v.id === view) + 1) % views.length].id), TOUR_MS);
    return () => clearTimeout(t);
  }, [touring, view, show]);

  const drag = useRef<{ id: number; x: number; y: number; far: number; mouse: boolean } | null>(null);
  const local = (e: React.PointerEvent): [number, number] => {
    const r = canvas.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  const users = meta?.objects.filter((o) => !o.ego) ?? [];
  const few = users.filter((o) => o.n < MIN_POINTS).length;
  const counts = Object.keys(plural).map((t) => ({ t, n: users.filter((o) => o.t === t).length }));
  const target = focus !== null ? meta?.objects[focus] : undefined;
  const live = state === "live";

  return (
    <figure className={cn("dark relative border border-rule bg-[#080c15] text-ink-2", className)}>
      <RegMarks />
      <div className="flex flex-wrap items-center justify-between gap-x-6 border-b border-rule pl-4 md:pl-5">
        <p className="label py-3.5">
          <span className="text-brand">{fig}</span> — Simulated LiDAR street
        </p>
        <div role="group" aria-label="View" className="-ml-4 flex w-[calc(100%+1rem)] border-t border-rule sm:ml-0 sm:w-auto sm:border-l sm:border-t-0">
          {views.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={view === v.id}
              onClick={() => {
                setTouched(true);
                show(v.id);
              }}
              className={cn(
                "relative h-12 flex-1 border-r border-rule px-4 text-[15px] transition-colors last:border-r-0 sm:flex-none md:px-5",
                view === v.id ? "bg-panel text-ink" : "text-ink-3 hover:text-ink",
              )}
            >
              {v.label}
              {view === v.id && (
                <span
                  aria-hidden
                  key={`${v.id}-${touring}`}
                  className="absolute inset-x-0 bottom-[-1px] h-0.5 origin-left bg-brand"
                  style={touring ? { animation: `tour-fill ${TOUR_MS}ms linear both` } : undefined}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div ref={wrap} data-state={state} className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(420px,66svh,680px)]">
        <Image
          src="/lidar/poster.webp"
          alt=""
          fill
          sizes="(min-width: 1320px) 1224px, 100vw"
          className={cn("object-cover transition-opacity duration-700", live ? "opacity-0" : "opacity-100")}
        />
        <canvas
          ref={canvas}
          role="img"
          aria-label="Simulated LiDAR point cloud of a Vietnamese street with cars, motorbikes and pedestrians. Drag to look around."
          className={cn(
            "absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing",
            live ? "opacity-100" : "opacity-0",
          )}
          onMouseDown={(e) => e.preventDefault()}
          onPointerDown={(e) => {
            drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, far: 0, mouse: e.pointerType === "mouse" };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const v = viewer.current;
            const d = drag.current;
            if (!v) return;
            if (d?.id === e.pointerId) {
              const dx = e.clientX - d.x;
              const dy = e.clientY - d.y;
              const far = d.far + Math.abs(dx) + Math.abs(dy);
              if (far > 5) {
                v.dragBy(dx, d.mouse ? dy : 0);
                setTouched(true);
              }
              drag.current = { ...d, x: e.clientX, y: e.clientY, far };
            } else if (e.pointerType === "mouse") v.point(local(e));
          }}
          onPointerUp={(e) => {
            const d = drag.current;
            drag.current = null;
            if (d && d.far <= 5 && viewer.current && viewer.current.pick(...local(e)) >= 0) setTouched(true);
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
          onPointerLeave={() => viewer.current?.point(null)}
        />
        <div
          ref={tags}
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden [&>span]:absolute [&>span]:left-0 [&>span]:top-0 [&>span]:whitespace-nowrap [&>span]:px-1.5 [&>span]:py-[3px] [&>span]:font-mono [&>span]:text-[11.5px] [&>span]:leading-none [&>span]:text-[#080c15]"
        />
      </div>

      <figcaption className="flex min-h-[4.25rem] flex-col border-t border-rule sm:flex-row sm:items-stretch sm:justify-between">
        <div aria-live="polite" className="flex min-h-[4.75rem] items-center px-4 py-3 text-[15px] leading-snug text-ink-3 sm:min-h-0 md:px-5">
          {target ? (
            <dl className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <dt className="sr-only">Type</dt>
              <dd className="flex items-center gap-2 capitalize text-ink">
                <span aria-hidden className="size-2.5" style={{ background: typeColor[target.t] }} />
                {target.t}
              </dd>
              <div className="flex gap-2">
                <dt className="text-ink-4">Size</dt>
                <dd>{`${target.l.toFixed(1)} × ${target.w.toFixed(1)} × ${target.h.toFixed(1)} m`}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-ink-4">In one sweep</dt>
                <dd>
                  {`${target.d.toFixed(0)} m away, `}
                  <span className={target.n < MIN_POINTS ? "text-[#ff8a8a]" : "text-pulse"}>
                    {`${target.n} ${target.n === 1 ? "point" : "points"}`}
                  </span>
                </dd>
              </div>
            </dl>
          ) : view === "sweep" && meta ? (
            <p>
              What a {meta.beams}-beam sensor on the car gets in one turn.{" "}
              <span className="text-[#ff8a8a]">{`${few} of ${users.length}`}</span> road users get fewer than {MIN_POINTS} points.
            </p>
          ) : view === "labels" && meta ? (
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {counts.map(({ t, n }) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden className="size-2.5" style={{ background: typeColor[t] }} />
                  <span className="text-ink">{n}</span> {n === 1 ? t : plural[t]}
                </li>
              ))}
            </ul>
          ) : (
            <p>{meta ? `${meta.sweeps} sweeps` : "Many sweeps"} stacked into one cloud, coloured by height. Drag to look around.</p>
          )}
        </div>
        {live && (
          <div className="flex shrink-0 items-center border-t border-rule sm:border-l sm:border-t-0">
            <button
              type="button"
              onClick={() => {
                setTouched(true);
                viewer.current?.next();
              }}
              className="group inline-flex h-11 flex-1 items-center gap-2 px-4 text-[15px] text-ink-2 transition-colors hover:text-ink sm:flex-none"
            >
              Next road user
              <ArrowRight aria-hidden className="size-4 text-ink-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button type="button" aria-label="Zoom in" className={control} onClick={() => { setTouched(true); viewer.current?.zoomBy(0.78); }}>
              <Plus aria-hidden className="size-4" />
            </button>
            <button type="button" aria-label="Zoom out" className={control} onClick={() => { setTouched(true); viewer.current?.zoomBy(1.28); }}>
              <Minus aria-hidden className="size-4" />
            </button>
            <button type="button" aria-label="Reset the camera" className={control} onClick={() => viewer.current?.reset()}>
              <RotateCcw aria-hidden className="size-4" />
            </button>
            {!still && (
              <button
                type="button"
                aria-label={playing ? "Pause" : "Play"}
                className={control}
                onClick={() => {
                  const v = viewer.current;
                  if (!v) return;
                  if (v.isPlaying()) v.pause();
                  else v.play();
                  setPlaying(v.isPlaying());
                }}
              >
                {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
              </button>
            )}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
