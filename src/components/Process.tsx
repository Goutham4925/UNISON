"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "One Brief",
    body: "You bring the whole ambition — not a sliced-up scope. We hear it once, together, as one room of brand, code and concrete people.",
  },
  {
    n: "02",
    title: "One Team",
    body: "The collective assembles the exact companies the project needs. They plug into a single squad with shared tools and one lead.",
  },
  {
    n: "03",
    title: "One Contract",
    body: "You sign once. Budgets, deadlines and accountability live in one place — no vendor finger-pointing, ever.",
  },
  {
    n: "04",
    title: "One Build",
    body: "Identity, software and space are designed in the same sprint cycles, so every decision feeds the others in real time.",
  },
  {
    n: "05",
    title: "One Handover",
    body: "A finished, living project — brand launched, product shipped, doors open. Then we stay on as one ongoing partner.",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-72%"]);

  return (
    <section id="process" ref={ref} className="relative h-[400vh]">
      <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden">
        <div className="mb-10 px-6 md:px-12">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-accent">
            02 / How it works
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight uppercase md:text-6xl">
            The whole project. <span className="text-stroke">Once.</span>
          </h2>
        </div>

        <motion.div style={{ x }} className="flex w-max gap-6 px-6 md:px-12">
          {steps.map((step) => (
            <article
              key={step.n}
              className="group relative flex h-[46vh] w-[78vw] shrink-0 flex-col justify-between rounded-2xl border border-line bg-surface p-8 transition-colors duration-300 hover:border-accent/40 md:w-[34rem] md:p-12"
            >
              <span className="font-display text-7xl font-bold text-stroke transition-colors duration-300 group-hover:text-accent group-hover:[-webkit-text-stroke:0px] md:text-8xl">
                {step.n}
              </span>
              <div>
                <h3 className="font-display mb-4 text-2xl font-bold uppercase tracking-tight md:text-3xl">
                  {step.title}
                </h3>
                <p className="max-w-md leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            </article>
          ))}

          <div className="flex h-[46vh] w-[60vw] shrink-0 items-center md:w-96">
            <p className="font-display text-5xl font-bold uppercase leading-tight tracking-tight md:text-6xl">
              That&apos;s
              <br />
              <span className="text-accent">it.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
