"use client";

const members = [
  "ATLAS BRANDING",
  "FORGE SOFTWARE",
  "MERIDIAN ARCHITECTS",
  "PULSE DIGITAL",
  "STUDIO NORTE",
  "VECTOR LABS",
  "GRANITE & CO",
  "ORBIT SYSTEMS",
];

function Row({
  items,
  reverse = false,
  outlined = false,
}: {
  items: string[];
  reverse?: boolean;
  outlined?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="flex overflow-hidden" aria-hidden={reverse}>
      <div
        className={`flex w-max shrink-0 items-center ${
          reverse ? "animate-marquee-slow [animation-direction:reverse]" : "animate-marquee"
        }`}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`font-display whitespace-nowrap px-8 text-5xl font-bold uppercase tracking-tight md:text-7xl ${
              outlined ? "text-stroke" : "text-foreground"
            }`}
          >
            {item}
            <span className="px-8 text-accent">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="overflow-hidden py-28">
      <p className="mb-12 px-6 text-xs font-medium uppercase tracking-[0.3em] text-accent md:px-12">
        04 / The collective
      </p>
      <div className="flex flex-col gap-6">
        <Row items={members.slice(0, 4)} />
        <Row items={members.slice(4)} reverse outlined />
      </div>
    </section>
  );
}
