import { Camera } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { BeforeAfter } from "./BeforeAfter";
import dirt from "@/assets/dirt-texture.jpg";
import beforeImg from "@/assets/before-yard.jpg";
import afterImg from "@/assets/after-yard.jpg";
import skidsteer from "@/assets/work-skidsteer.jpg";

const SLOTS = [
  "Water Line Install — Albion",
  "Driveway Grading — Medina",
  "Foundation Excavation",
  "Meter Pit Replacement",
  "Drainage Trench",
  "Lot Clearing & Prep",
  "Lawn Restoration",
  "Municipal Tap-In",
];

function PhotoSlot({ label }: { label: string }) {
  return (
    <div
      className="group relative flex aspect-4/3 flex-col items-center justify-center overflow-hidden border border-border bg-secondary text-center"
      style={{ backgroundImage: `url(${dirt})`, backgroundSize: "420px" }}
    >
      <div className="absolute inset-0 bg-background/82 transition-colors duration-300 group-hover:bg-background/72" />
      <div className="relative px-4">
        <Camera className="mx-auto h-6 w-6 text-earth" strokeWidth={1.5} />
        <p className="mt-3 font-display text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
          {label}
        </p>
        <p className="mt-1 text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
          Project photo coming soon
        </p>
      </div>
      <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Our work"
          title="Straight Lines, Clean Finishes"
          intro="Job photography is being shot now. Drag the sliders below to see what a Laser Grade restoration looks like."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal className="sm:col-span-2">
            <BeforeAfter before={beforeImg} after={afterImg} label="Residential water line" />
            <p className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
              Placeholder — residential water line &amp; restoration
            </p>
          </Reveal>
          <Reveal delay={80}>
            <img
              src={skidsteer}
              alt="White skid steer loader on a freshly graded dirt lot"
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-4/3 w-full object-cover"
            />
            <p className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
              Placeholder — site prep &amp; grading
            </p>
          </Reveal>
          <Reveal delay={140}>
            <BeforeAfter before={beforeImg} after={afterImg} label="Trench restoration" />
            <p className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
              Placeholder — trench backfill &amp; seed
            </p>
          </Reveal>
          {SLOTS.map((label, i) => (
            <Reveal key={label} delay={(i % 4) * 70}>
              <PhotoSlot label={label} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}