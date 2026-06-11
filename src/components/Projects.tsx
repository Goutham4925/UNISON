"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type Project = {
  title: string;
  scope: string;
  year: string;
  gradient: string;
  pattern: "grid" | "rings" | "diag";
};

const projects: Project[] = [
  {
    title: "Meridian District",
    scope: "Brand · Platform · Masterplan",
    year: "2025",
    gradient: "from-[#1b2a10] via-[#0f1a08] to-[#0a0a0a]",
    pattern: "grid",
  },
  {
    title: "Halcyon Bank HQ",
    scope: "Identity · Fintech App · Tower",
    year: "2025",
    gradient: "from-[#0e1f33] via-[#0a1422] to-[#0a0a0a]",
    pattern: "rings",
  },
  {
    title: "Nocturne Museum",
    scope: "Brand · Ticketing OS · Building",
    year: "2024",
    gradient: "from-[#2b150b] via-[#1a0d07] to-[#0a0a0a]",
    pattern: "diag",
  },
  {
    title: "Veldt Smart Campus",
    scope: "Naming · IoT Cloud · Urbanism",
    year: "2024",
    gradient: "from-[#22202c] via-[#141320] to-[#0a0a0a]",
    pattern: "grid",
  },
];

const patterns: Record<Project["pattern"], React.CSSProperties> = {
  grid: {
    backgroundImage:
      "linear-gradient(rgba(242,240,234,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(242,240,234,0.08) 1px, transparent 1px)",
    backgroundSize: "56px 56px",
  },
  rings: {
    backgroundImage:
      "repeating-radial-gradient(circle at 70% 40%, transparent 0, transparent 38px, rgba(242,240,234,0.08) 39px, transparent 40px)",
  },
  diag: {
    backgroundImage:
      "repeating-linear-gradient(45deg, rgba(242,240,234,0.07) 0, rgba(242,240,234,0.07) 1px, transparent 1px, transparent 28px)",
  },
};

function ProjectPanel({ p, flip }: { p: Project; flip: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex flex-col gap-6 md:flex-row md:items-center md:gap-12 ${
        flip ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className="relative h-[52vh] w-full overflow-hidden rounded-2xl border border-line md:w-3/5">
        <motion.div
          style={{ y }}
          className={`absolute -inset-y-[14%] inset-x-0 bg-gradient-to-br ${p.gradient}`}
        >
          <div className="absolute inset-0" style={patterns[p.pattern]} />
        </motion.div>
        <motion.span
          style={{ y: titleY }}
          aria-hidden
          className="font-display absolute inset-0 flex items-center justify-center text-[8vw] font-bold uppercase tracking-tight text-foreground/10 md:text-7xl"
        >
          {p.title.split(" ")[0]}
        </motion.span>
        <span className="absolute right-5 top-5 rounded-full border border-line bg-background/60 px-4 py-1.5 text-xs uppercase tracking-widest text-muted backdrop-blur">
          {p.year}
        </span>
      </div>

      <div className="md:w-2/5">
        <h3 className="font-display mb-3 text-3xl font-bold uppercase tracking-tight transition-colors duration-300 group-hover:text-accent md:text-5xl">
          {p.title}
        </h3>
        <p className="mb-5 text-sm uppercase tracking-[0.2em] text-muted">
          {p.scope}
        </p>
        <p className="max-w-sm leading-relaxed text-muted">
          One alliance delivered the identity, the software and the space —
          signed as a single project, shipped as a single result.
        </p>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative px-6 py-32 md:px-12">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-accent">
        03 / Selected work
      </p>
      <h2 className="font-display mb-20 text-[11vw] leading-none font-bold uppercase tracking-tight md:text-8xl">
        Whole <span className="text-stroke">Projects</span>
      </h2>
      <div className="flex flex-col gap-28 md:gap-40">
        {projects.map((p, i) => (
          <ProjectPanel key={p.title} p={p} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
