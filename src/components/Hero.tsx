"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const lineVariants = {
  hidden: { y: "110%" },
  visible: (i: number) => ({
    y: "0%",
    transition: {
      duration: 0.9,
      delay: 0.15 + i * 0.12,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

function HeroLine({
  children,
  index,
  className = "",
}: {
  children: React.ReactNode;
  index: number;
  className?: string;
}) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        custom={index}
        variants={lineVariants}
        initial="hidden"
        animate="visible"
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-dvh flex-col justify-between overflow-hidden px-6 pt-28 pb-10 md:px-12"
    >
      {/* backdrop grid lines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <motion.div style={{ y, opacity, scale }} className="relative">
        <p className="mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-muted">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-accent" />
          A collective of companies — est. for the impossible
        </p>

        <h1 className="font-display text-[13.5vw] leading-[0.92] font-bold tracking-[-0.03em] uppercase md:text-[10.5vw]">
          <HeroLine index={0}>Many</HeroLine>
          <HeroLine index={1} className="text-stroke">
            Companies.
          </HeroLine>
          <HeroLine index={2}>
            One <span className="text-accent">Force.</span>
          </HeroLine>
        </h1>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md text-base leading-relaxed text-muted md:text-lg"
        >
          Branding studios, software houses and architecture firms — allied
          under one roof to take entire projects from first sketch to final
          handover. No handoffs. No gaps. One accountable force.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted"
          aria-hidden
        >
          Scroll
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block"
          >
            ↓
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
}
