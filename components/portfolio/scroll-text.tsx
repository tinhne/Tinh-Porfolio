"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  // Unlit words stay readable (0.5, not 0.24): the About copy must read before it is fully lit.
  const opacity = useTransform(progress, range, [0.5, 1]);
  // Reduced motion is handled in CSS so the server and the browser render the same markup.
  return (
    <motion.span style={{ opacity }} className="motion-reduce:opacity-100!">
      {children}{" "}
    </motion.span>
  );
}

/** Paragraph whose words light up as it scrolls through the viewport. */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.8"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={`relative ${className ?? ""}`}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </p>
  );
}
