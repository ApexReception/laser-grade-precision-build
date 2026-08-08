import { useEffect, useRef, useState } from "react";
import { Crosshair, ShieldCheck, MapPin, Sprout } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const POINTS = [
  {
    icon: Crosshair,
    title: "Laser-Guided Precision",
    body: "Grade is set with laser equipment, not eyeballed. Slopes drain the way they were engineered to.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    body: "Fully covered and code-compliant on every municipal water and sewer connection we touch.",
  },
  {
    icon: MapPin,
    title: "Local & Owner-Operated",
    body: "Jason Pilon is on the job, on the machine, and on the phone. No call centers, no subcontract shuffle.",
  },
  {
    icon: Sprout,
    title: "Clean Restorations",
    body: "Backfilled, graded, seeded and raked. We leave your property better than we found it.",
  },
];

const STATS = [
  { value: 15, suffix: "+", label: "Years in the dirt" },
  { value: 400, suffix: "+", label: "Projects completed" },
  { value: 100, suffix: "%", label: "Word-of-mouth referrals" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(value);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / 1200, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="font-display text-5xl font-semibold text-ink-foreground sm:text-6xl">
      {n}
      {suffix}
    </span>
  );
}

export function Why() {
  return (
    <section id="why" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          inverted
          eyebrow="Why Laser Grade"
          title="Built on Referrals, Backed by Precision"
        />

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <p.icon className="h-7 w-7 text-primary" strokeWidth={1.5} />
              <h3 className="mt-5 font-display text-lg font-semibold text-ink-foreground">
                {p.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-foreground/65">{p.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 border-t border-ink-foreground/12 pt-12">
          <p className="mb-8 text-[0.6rem] uppercase tracking-[0.28em] text-primary">
            Placeholder figures — supply real numbers before launch
          </p>
          <div className="grid gap-10 sm:grid-cols-3">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 100}>
                <Counter value={s.value} suffix={s.suffix} />
                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-ink-foreground/60">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}