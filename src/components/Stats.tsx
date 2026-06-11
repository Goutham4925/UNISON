"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const stats = [
  { value: 24, suffix: "", label: "Member companies" },
  { value: 68, suffix: "+", label: "Whole projects delivered" },
  { value: 11, suffix: "", label: "Countries built in" },
  { value: 1, suffix: "", label: "Contract you sign" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 60, damping: 20 });
  const display = useTransform(spring, (v) => Math.round(v).toString());

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="border-y border-line px-6 py-24 md:px-12">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              duration: 0.7,
              delay: i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <dd className="font-display mb-3 text-6xl font-bold tracking-tight text-accent md:text-8xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </dd>
            <dt className="text-xs uppercase tracking-[0.25em] text-muted">
              {stat.label}
            </dt>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
