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

      </div>
    </section>
  );
}