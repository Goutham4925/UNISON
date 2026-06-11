"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function CTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <section
      id="join"
      ref={ref}
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden px-6 py-32 md:px-12"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60vw] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/8 blur-[120px]"
      />

      <motion.div style={{ scale, opacity }} className="relative text-center">
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.3em] text-accent">
          05 / Bring the whole thing
        </p>
        <h2 className="font-display mx-auto mb-10 max-w-5xl text-[12vw] leading-[0.95] font-bold uppercase tracking-tight md:text-8xl">
          Got a project too <span className="text-stroke">big</span> for one
          company?
        </h2>
        <p className="mx-auto mb-12 max-w-md leading-relaxed text-muted">
          Perfect. That&apos;s the only kind we take. Tell us the whole
          ambition — we&apos;ll assemble the force.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="mailto:hello@unison.collective"
            className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-accent px-10 py-4 font-display text-sm font-bold uppercase tracking-widest text-background transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            Start a project
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="mailto:members@unison.collective"
            className="inline-flex min-h-14 items-center rounded-full border border-line px-10 py-4 font-display text-sm font-bold uppercase tracking-widest text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            Join as a company
          </a>
        </div>
      </motion.div>
    </section>
  );
}
