"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

const TEXT =
  "Big projects break when ten vendors pull in ten directions. We removed the directions. Brand, build and blueprint move as a single organism — one contract, one timeline, one obsession with the result.";

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const color = useTransform(
    progress,
    [range[0], range[1]],
    ["#3a382f", "#f2f0ea"]
  );
  return (
    <motion.span style={{ opacity, color }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = TEXT.split(" ");

  return (
    <section id="manifesto" className="relative px-6 py-32 md:px-12 md:py-48">
      <p className="mb-12 text-xs font-medium uppercase tracking-[0.3em] text-accent">
        01 / Manifesto
      </p>
      <div ref={ref}>
        <p className="font-display max-w-5xl text-3xl leading-[1.25] font-medium tracking-tight md:text-5xl lg:text-6xl">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word
                key={i}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}
