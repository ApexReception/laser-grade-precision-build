import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const ITEMS = [
  {
    quote:
      "PLACEHOLDER — Replace with a real customer quote. New water service run from the road to the house in a single day, and you'd never know they dug up the yard.",
    name: "Customer Name",
    location: "Albion, NY",
  },
  {
    quote:
      "PLACEHOLDER — Replace with a real customer quote. Straight answers, fair price, and the grade came out perfect for drainage.",
    name: "Customer Name",
    location: "Medina, NY",
  },
  {
    quote:
      "PLACEHOLDER — Replace with a real customer quote. Jason showed up when he said he would and cleaned everything up before leaving.",
    name: "Customer Name",
    location: "Brockport, NY",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const item = ITEMS[i]!;

  return (
    <section className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading inverted eyebrow="Word of mouth" title="What Neighbors Say" />

        <Reveal delay={100} className="mt-12">
          <div className="max-w-3xl">
            <Quote className="h-8 w-8 text-primary" strokeWidth={1.5} />
            <blockquote className="mt-6 font-display text-2xl font-medium leading-snug text-ink-foreground sm:text-3xl">
              {item.quote}
            </blockquote>
            <p className="mt-6 text-xs uppercase tracking-[0.24em] text-sand">
              {item.name} · {item.location}
            </p>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setI((v) => (v - 1 + ITEMS.length) % ITEMS.length)}
              className="border border-ink-foreground/25 p-3 text-ink-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setI((v) => (v + 1) % ITEMS.length)}
              className="border border-ink-foreground/25 p-3 text-ink-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <span className="ml-3 text-xs tracking-[0.24em] text-ink-foreground/50">
              {String(i + 1).padStart(2, "0")} / {String(ITEMS.length).padStart(2, "0")}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}