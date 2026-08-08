import { Logo } from "./Logo";
import { ADDRESS, EMAIL, PHONE, PHONE_HREF, SERVICES } from "./data";

export function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-20 text-ink-foreground lg:pb-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size="md" tagline />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-foreground/60">
              Grading, excavation and sitework contractor serving Albion and Western New York.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-[0.65rem] uppercase tracking-[0.28em] text-sand">Explore</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-ink-foreground/70">
              {[
                ["#services", "Services"],
                ["#why", "Why Laser Grade"],
                ["#work", "Our Work"],
                ["#area", "Service Area"],
                ["#contact", "Free Estimate"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="transition-colors hover:text-primary">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[0.65rem] uppercase tracking-[0.28em] text-sand">Services</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-ink-foreground/70">
              {SERVICES.map((s) => (
                <li key={s.id}>{s.title}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.65rem] uppercase tracking-[0.28em] text-sand">Contact</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-ink-foreground/70">
              <li>Jason Pilon</li>
              <li>
                <a href={PHONE_HREF} className="transition-colors hover:text-primary">
                  {PHONE}
                </a>
              </li>
              <li className="break-all">
                <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-primary">
                  {EMAIL}
                </a>
              </li>
              <li className="leading-relaxed">{ADDRESS}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-ink-foreground/12 pt-6 text-xs text-ink-foreground/45">
          © {new Date().getFullYear()} Laser Grade. All rights reserved.
        </div>
      </div>
    </footer>
  );
}