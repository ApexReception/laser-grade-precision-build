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
              Placeholder town list — don&apos;t see yours? Call and ask.
            </p>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="relative aspect-square w-full overflow-hidden border border-border bg-background">
            <svg
              viewBox="0 0 400 400"
              role="img"
              aria-label="Stylized map of the Laser Grade service area centered on Albion, New York"
              className="h-full w-full"
            >
              <defs>
                <pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse">
                  <path d="M25 0H0V25" fill="none" stroke="var(--border)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#grid)" />
              {[70, 120, 170].map((r) => (
                <circle
                  key={r}
                  cx="190"
                  cy="185"
                  r={r}
                  fill="none"
                  stroke="var(--earth)"
                  strokeOpacity="0.45"
                  strokeDasharray="4 6"
                />
              ))}
              <path
                d="M20 120 C 110 90, 250 140, 385 105"
                fill="none"
                stroke="var(--earth-deep)"
                strokeOpacity="0.5"
                strokeWidth="2"
              />
              <circle cx="190" cy="185" r="7" fill="var(--primary)" />
              <line x1="190" y1="185" x2="390" y2="185" stroke="var(--primary)" strokeWidth="1.5" />
              <text
                x="196"
                y="172"
                fill="var(--foreground)"
                fontSize="14"
                fontFamily="Oswald, sans-serif"
                letterSpacing="2"
              >
                ALBION, NY
              </text>
              <text x="252" y="300" fill="var(--muted-foreground)" fontSize="11" letterSpacing="1">
                Rochester
              </text>
              <circle cx="300" cy="288" r="4" fill="var(--earth)" />
              <text x="52" y="252" fill="var(--muted-foreground)" fontSize="11" letterSpacing="1">
                Medina
              </text>
              <circle cx="100" cy="240" r="4" fill="var(--earth)" />
            </svg>
            <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-ink px-3 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-ink-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" /> Orleans County &amp; beyond
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}