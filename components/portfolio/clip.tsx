"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { clips } from "@/lib/clips";
import { cn } from "@/lib/utils";
import { RegMarks } from "./primitives";

/**
 * Plays while on screen, stops off screen. Starts paused for reduced motion and data saver.
 * With `hover`, a mouse has to be over the surrounding card first, so a row of cards stays still.
 */
function useClip(share = 0.35, hover = false) {
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [wanted, setWanted] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = video.current!;
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.intersectionRatio >= share), {
      threshold: [0, share],
    });
    io.observe(el);
    const auto = !save && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const card = hover && matchMedia("(hover: hover)").matches ? el.closest("li") : null;
    const enter = () => setWanted(true);
    const leave = () => setWanted(false);
    if (auto && card) {
      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointerleave", leave);
    } else if (auto) {
      setWanted(true);
    }
    return () => {
      io.disconnect();
      card?.removeEventListener("pointerenter", enter);
      card?.removeEventListener("pointerleave", leave);
    };
  }, [share, hover]);

  useEffect(() => {
    const el = video.current!;
    if (!wanted || !onScreen) {
      el.pause();
      return;
    }
    // A pause() that lands before play() settles rejects with AbortError: that one is ours.
    el.play().catch((e: Error) => {
      if (e.name !== "AbortError") setWanted(false);
    });
  }, [wanted, onScreen]);

  const media = {
    ref: video,
    muted: true,
    loop: true,
    playsInline: true,
    preload: "none" as const,
    onPlaying: () => setStarted(true),
    onTimeUpdate: () => {
      const el = video.current!;
      if (bar.current && el.duration) bar.current.style.transform = `scaleX(${el.currentTime / el.duration})`;
    },
  };
  return { media, bar, started, playing: wanted, toggle: () => setWanted((w) => !w) };
}

function Screen({
  slug,
  sizes,
  eager,
  ratio,
  clip,
}: {
  slug: string;
  sizes: string;
  eager?: boolean;
  /** Crops the recording to this shape, from the top. Default: its own shape. */
  ratio?: string;
  clip: ReturnType<typeof useClip>;
}) {
  const info = clips[slug];
  return (
    <div className="relative overflow-hidden bg-panel" style={{ aspectRatio: ratio ?? `${info.width} / ${info.height}` }}>
      <Image
        src={`/clips/${slug}.webp`}
        alt=""
        fill
        sizes={sizes}
        preload={eager}
        loading={eager ? "eager" : undefined}
        className="object-cover object-top"
      />
      <video
        {...clip.media}
        src={`/clips/${slug}.mp4`}
        width={info.width}
        height={info.height}
        role="img"
        aria-label={info.alt}
        className={cn(
          "absolute inset-0 size-full object-cover object-top transition-opacity duration-500",
          clip.started ? "opacity-100" : "opacity-0",
        )}
      />
      <span
        ref={clip.bar}
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand transition-transform duration-300 ease-linear"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

function Toggle({ clip, name, className }: { clip: ReturnType<typeof useClip>; name?: string; className?: string }) {
  const Icon = clip.playing ? Pause : Play;
  return (
    <button
      type="button"
      onClick={clip.toggle}
      aria-label={`${clip.playing ? "Pause" : "Play"} the ${name ? `${name} ` : ""}video`}
      className={cn("inline-flex size-11 items-center justify-center transition-colors", className)}
    >
      <Icon aria-hidden className="size-4" />
    </button>
  );
}

/** Case-study header: the recording in the site's figure frame, with a caption under it. */
export function ClipFigure({ slug }: { slug: string }) {
  const info = clips[slug];
  const clip = useClip();
  return (
    <>
      <div className="relative border border-rule bg-panel">
        <RegMarks />
        <div className="flex items-stretch justify-between border-b border-rule pl-4 md:pl-5">
          <p className="label self-center">
            <span className="text-brand">Demo</span> — {info.source}
            <span className="hidden text-ink-4 sm:inline"> / {info.seconds} s, no sound</span>
          </p>
          <Toggle clip={clip} className="border-l border-rule text-ink-3 hover:bg-panel-2 hover:text-ink" />
        </div>
        <Screen slug={slug} eager sizes="(min-width: 1320px) 1224px, 100vw" clip={clip} />
      </div>
      <figcaption className="mt-3 max-w-[80ch] text-pretty text-[15px] leading-relaxed text-ink-3">{info.caption}</figcaption>
    </>
  );
}

/** Home page: the recording is the link to its case study, with the pause button beside it. */
export function ClipLink({ slug, href, label }: { slug: string; href: string; label: string }) {
  const clip = useClip(0.75); // one at a time: neighbours share the screen on the home page
  return (
    <div className="relative border border-rule bg-panel">
      <RegMarks />
      <Link href={href} aria-label={label} data-cursor="View" className="block">
        <Screen slug={slug} sizes="(min-width: 1024px) 760px, 100vw" clip={clip} />
      </Link>
      <Toggle
        clip={clip}
        className="absolute bottom-0 right-0 border-l border-t border-rule bg-panel text-ink-2 hover:bg-panel-2 hover:text-ink"
      />
    </div>
  );
}

/** Small home-page card: plays under the mouse, or while on screen where there is no mouse. */
export function ClipCard({ slug, title }: { slug: string; title: string }) {
  const clip = useClip(0.75, true);
  return (
    <div className="relative border-b border-rule">
      <Screen slug={slug} ratio="16 / 9" sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" clip={clip} />
      {/* Above the card's stretched link, so pausing doesn't open the case study. */}
      <Toggle
        clip={clip}
        name={title}
        className="absolute bottom-0 right-0 z-10 border-l border-t border-rule bg-panel text-ink-2 hover:bg-panel-2 hover:text-ink"
      />
    </div>
  );
}
