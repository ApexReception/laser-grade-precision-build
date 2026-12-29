import { useEffect, useState } from "react";
import { Phone, ArrowDown } from "lucide-react";
import heroImg from "@/assets/hero-jobsite.jpg";
import { PHONE, PHONE_HREF } from "./data";

export function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setOffset(Math.min(window.scrollY, 700) * 0.18));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink">
      <img
        src={heroImg}
        alt="Compact excavator and skid steer at a dig beside a farm field"
        width={1920}
        height={1088}
        fetchPriority="high"
        style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.08)` }}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/45" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:pb-28 lg:px-8">
        <span className="laser-rule mb-8 block max-w-md" />
        <p className="mb-5 text-[0.7rem] font-medium uppercase tracking-[0.34em] text-sand">
          Albion, New York · Owner Operated
        </p>
        <h1 className="max-w-4xl font-display text-[2.6rem] font-semibold leading-[0.95] text-ink-foreground sm:text-6xl lg:text-8xl">
          Precision Grading, Excavation &amp; Sitework
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-foreground/75 sm:text-lg">
          Serving Albion &amp; Western New York — specializing in new water line installation.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center gap-2.5 bg-primary px-7 py-4 font-display text-base font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 hover:bg-primary/90"
          >
            <Phone className="h-5 w-5 shrink-0" /> Call Now — {PHONE}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2.5 border border-ink-foreground/35 px-7 py-4 font-display text-base font-semibold uppercase tracking-[0.12em] text-ink-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Get a Free Estimate <ArrowDown className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}