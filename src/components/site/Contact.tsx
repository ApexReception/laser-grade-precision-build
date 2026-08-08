import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { ADDRESS, EMAIL, PHONE, PHONE_HREF, SERVICES } from "./data";

const fieldClass =
  "w-full border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Free estimate"
            title="Talk to Jason Directly"
            intro="Call for the fastest answer, or send the details and we'll get back to you with a quote."
          />

          <Reveal delay={100} className="mt-10 space-y-4">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-4 bg-primary px-6 py-5 text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Phone className="h-7 w-7 shrink-0" />
              <span className="min-w-0">
                <span className="block text-[0.6rem] uppercase tracking-[0.24em] opacity-80">
                  Tap to call — Jason Pilon
                </span>
                <span className="block font-display text-2xl font-semibold sm:text-3xl">
                  {PHONE}
                </span>
              </span>
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-4 border border-border bg-card px-6 py-4 transition-colors hover:border-primary"
            >
              <Mail className="h-5 w-5 shrink-0 text-earth" />
              <span className="min-w-0 truncate text-sm text-foreground">{EMAIL}</span>
            </a>

            <address className="flex items-start gap-4 border border-border bg-card px-6 py-4 not-italic">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-earth" />
              <span className="text-sm leading-relaxed text-foreground">{ADDRESS}</span>
            </address>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="border border-border bg-card p-6 sm:p-9">
            {sent ? (
              <div className="flex min-h-[24rem] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-primary" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">
                  Request Received
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Thanks — Jason will follow up shortly. Need it sooner? Call {PHONE}.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-7 border border-border px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-foreground">
                  Request an Estimate
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Name
                    </label>
                    <input id="name" name="name" required className={fieldClass} placeholder="Full name" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Phone
                    </label>
                    <input id="phone" name="phone" type="tel" required className={fieldClass} placeholder="(585) 000-0000" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required className={fieldClass} placeholder="you@example.com" />
                </div>
                <div>
                  <label htmlFor="project" className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Project type
                  </label>
                  <select id="project" name="project" required defaultValue="" className={fieldClass}>
                    <option value="" disabled>
                      Select a service
                    </option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Other">Something else</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="details" className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Brief description
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    className={fieldClass}
                    placeholder="Tell us about the site, timeline and access."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-ink px-6 py-4 font-display text-sm font-semibold uppercase tracking-[0.16em] text-ink-foreground transition-colors hover:bg-primary"
                >
                  Send Estimate Request
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}