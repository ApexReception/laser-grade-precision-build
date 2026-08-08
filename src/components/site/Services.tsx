import { SERVICES } from "./data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";
import dirt from "@/assets/dirt-texture.jpg";

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-background py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-multiply"
        style={{ backgroundImage: `url(${dirt})`, backgroundSize: "600px" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title="Dialed-in Sitework, Start to Finish"
          intro="One crew, one point of contact, and equipment set to the tenth of an inch. From the first cut to final restoration."
        />

        <div className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            const flagship = "flagship" in s && s.flagship;
            return (
              <Reveal
                key={s.id}
                delay={i * 70}
                className={cn(flagship && "sm:col-span-2 lg:col-span-3")}
              >
                <article
                  className={cn(
                    "group relative flex h-full flex-col p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-9 lg:p-12",
                    flagship ? "bg-ink text-ink-foreground" : "bg-card",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-8 w-8 shrink-0",
                      flagship ? "text-primary" : "text-earth",
                    )}
                    strokeWidth={1.5}
                  />
                  {flagship ? (
                    <span className="mt-6 inline-flex w-fit border border-primary px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-primary">
                      Our Specialty
                    </span>
                  ) : null}
                  <h3
                    className={cn(
                      "mt-4 font-display font-semibold leading-tight",
                      flagship ? "text-3xl sm:text-4xl" : "text-xl",
                    )}
                  >
                    {s.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-3 text-sm leading-relaxed",
                      flagship
                        ? "max-w-md text-base text-ink-foreground/70"
                        : "text-muted-foreground",
                    )}
                  >
                    {s.description}
                  </p>
                  <span className="mt-auto block h-px w-0 bg-primary transition-all duration-300 group-hover:w-16 pt-6" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}