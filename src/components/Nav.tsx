"use client";

import { motion, useScroll, useSpring } from "framer-motion";

const links = [
  { label: "Manifesto", href: "#manifesto" },
  { label: "Disciplines", href: "#disciplines" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Join", href: "#join" },
];

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="fixed inset-x-0 top-0 z-100 mix-blend-difference">
      <motion.div
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent"
        style={{ scaleX: progress }}
      />
      <nav
        aria-label="Primary"
        className="flex items-center justify-between px-6 py-5 md:px-12"
      >
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-foreground"
        >
          UNISON<span className="text-accent">*</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-opacity duration-200 hover:opacity-60"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#join"
          className="text-xs font-medium uppercase tracking-[0.2em] text-foreground underline underline-offset-4 md:hidden"
        >
          Join
        </a>
      </nav>
    </header>
  );
}
