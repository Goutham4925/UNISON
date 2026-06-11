"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

type Discipline = {
  index: string;
  title: string;
  tagline: string;
  body: string;
  tags: string[];
  hue: string;
};

const disciplines: Discipline[] = [
  {
    index: "01",
    title: "Branding",
    tagline: "The story before the structure.",
    body: "Identity systems, naming, art direction and campaigns. Our brand studios give every project a voice loud enough to carry it — before a single line of code or concrete is poured.",
    tags: ["Identity", "Strategy", "Art Direction", "Motion", "Campaigns"],
    hue: "from-[#d4ff3f]/20 via-transparent to-transparent",
  },
  {
    index: "02",
    title: "Software",
    tagline: "The nervous system of everything.",
    body: "Platforms, products, infrastructure and AI. Our engineering houses wire the project together — web, mobile, embedded, cloud — so the vision actually runs.",
    tags: ["Web & Mobile", "Platforms", "AI / ML", "Cloud", "DevOps"],
    hue: "from-[#3f9fff]/20 via-transparent to-transparent",
  },
  {
    index: "03",
    title: "Architecture",
    tagline: "Where the idea becomes a place.",
    body: "Masterplans, buildings, interiors and experiential spaces. Our architecture firms translate brand and technology into physical worlds people walk through.",
    tags: ["Masterplanning", "Buildings", "Interiors", "Urbanism", "Spatial UX"],
    hue: "from-[#ff6b3f]/20 via-transparent to-transparent",
  },
];

function Card({
  d,
  i,
  total,
  progress,
}: {
  d: Discipline;
  i: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - i) * 0.05;
  const scale = useTransform(progress, [i / total, 1], [1, targetScale]);

  return (
    <div
      className="sticky flex items-start justify-center"
      style={{ top: `calc(12vh + ${i * 2.5}rem)` }}
    >
      <motion.article
        style={{ scale }}
        className="relative w-full origin-top overflow-hidden rounded-2xl border border-line bg-surface px-7 py-10 md:px-14 md:py-16"
      >
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${d.hue}`}
        />
        <div className="relative flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-muted">
              {d.index} — Discipline
            </p>
            <h3 className="font-display mb-3 text-5xl font-bold tracking-tight uppercase md:text-7xl">
              {d.title}
            </h3>
            <p className="mb-6 text-lg text-accent">{d.tagline}</p>
            <p className="leading-relaxed text-muted">{d.body}</p>
          </div>
          <ul className="flex max-w-xs flex-wrap gap-2 md:justify-end">
            {d.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-4 py-1.5 text-xs uppercase tracking-wider text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </motion.article>
    </div>
  );
}

export default function Disciplines() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section id="disciplines" className="relative px-6 py-24 md:px-12">
      <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-[11vw] leading-none font-bold tracking-tight uppercase md:text-8xl">
          Three <span className="text-stroke">Crafts</span>
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          Every member company is a master of one craft. Together they cover
          the whole project — end to end.
        </p>
      </div>

      <div ref={ref} className="flex flex-col gap-[12vh] pb-[12vh]">
        {disciplines.map((d, i) => (
          <Card
            key={d.title}
            d={d}
            i={i}
            total={disciplines.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
