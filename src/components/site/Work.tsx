import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { BeforeAfter } from "./BeforeAfter";
import baBefore from "@/assets/ba-before.jpg";
import baAfter from "@/assets/ba-after.jpg";
import skidsteer from "@/assets/work-skidsteer.jpg";
import trenchImg from "@/assets/before-yard.jpg";
import seedImg from "@/assets/after-yard.jpg";
import galWaterLine from "@/assets/gal-water-line.jpg";
import galDriveway from "@/assets/gal-driveway.jpg";
import galFoundation from "@/assets/gal-foundation.jpg";
import galMeterPit from "@/assets/gal-meter-pit.jpg";
import galDrainage from "@/assets/gal-drainage.jpg";
import galClearing from "@/assets/gal-clearing.jpg";
import galLawn from "@/assets/gal-lawn.jpg";
import galTapIn from "@/assets/gal-tap-in.jpg";

const PROJECTS = [
  {
    img: galWaterLine,
    label: "Water Line Install — Albion",
    alt: "New water service line with brass fittings in an open trench",
  },
  {
    img: galDriveway,
    label: "Driveway Grading",
    alt: "Freshly graded gravel driveway leading to a lakefront home",
  },
  {
    img: galFoundation,
    label: "Foundation Excavation",
    alt: "Foundation footing excavation cut to grade on a wooded lot",
  },
  {
    img: galMeterPit,
    label: "Catch Basin & Drainage",
    alt: "Catch basin set in a lawn, with its grate and two shovels beside it",
  },
  {
    img: galDrainage,
    label: "Drainage Trench",
    alt: "Stone drainage trench running along a tree line",
  },
  {
    img: galClearing,
    label: "Lot Clearing & Prep",
    alt: "Cleared and rough-graded building lot with skid steer working",
  },
  {
    img: galLawn,
    label: "Lawn Restoration",
    alt: "Finished lawn and fresh landscaping at a new build",
  },
  {
    img: galTapIn,
    label: "Underground Pipe Connection",
    alt: "White PVC drain pipe with a branch connection in an open trench",
  },
];

function PhotoTile({ img, label, alt }: { img: string; label: string; alt: string }) {
  return (
    <figure className="group relative aspect-4/3 overflow-hidden border border-border bg-ink">
      <img
        src={img}
        alt={alt}
        loading="lazy"
        width={800}
        height={600}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-ink/85 px-3 py-2 text-[0.62rem] uppercase tracking-[0.18em] text-ink-foreground">
        {label}
      </figcaption>
      <span className="absolute left-0 top-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
    </figure>
  );
}

export function Work() {
  return (
    <section id="work" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Our work"
          title="Straight Lines, Clean Finishes"
          intro="Real jobs from around Orleans County. Drag the slider to watch a yard go from graded dirt to finished lawn — same house, same season."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <BeforeAfter before={baBefore} after={baAfter} label="Lawn install" />
            <p className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
              Same yard — graded, seeded, grown in
            </p>
          </Reveal>
          <Reveal delay={80}>
            <PhotoTile
              img={skidsteer}
              label="Site Prep & Grading"
              alt="Skid steer and truck working a water line trench along a residential street"
            />
          </Reveal>
          <Reveal delay={120}>
            <PhotoTile
              img={trenchImg}
              label="Water Line Going In"
              alt="Open trench with new water service line crossing a residential lawn"
            />
          </Reveal>
          <Reveal delay={160}>
            <PhotoTile
              img={seedImg}
              label="Trench Backfill & Seed"
              alt="Backfilled trench line graded smooth and seeded for regrowth"
            />
          </Reveal>
          {PROJECTS.map((p, i) => (
            <Reveal key={p.label} delay={(i % 4) * 70}>
              <PhotoTile img={p.img} label={p.label} alt={p.alt} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
