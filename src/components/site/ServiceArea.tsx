import { MapPin } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { TOWNS } from "./data";

export function ServiceArea() {
  return (
    <section id="area" className="bg-secondary py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Service area"
            title="Based in Albion. Working Across Western New York."
            intro="Home base is Orleans County, and we run jobs throughout the greater Rochester region and surrounding Western New York towns."
          />
          <Reveal delay={120} className="mt-10">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {TOWNS.map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm text-foreground">
                  <span className="h-px w-3 shrink-0 bg-primary" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Don&apos;t see your town? Call and ask — if it&apos;s worth the drive, we&apos;re there.
            </p>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="relative aspect-square w-full overflow-hidden border border-border bg-background">
            <iframe
              src="https://www.google.com/maps?q=Albion,+NY&z=9&output=embed"
              title="Map of the Laser Grade service area centered on Albion, New York"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 bg-ink px-3 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-ink-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" /> Orleans County &amp; beyond
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
