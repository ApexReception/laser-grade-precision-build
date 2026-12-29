import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, CheckCircle2, CalendarDays } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { ADDRESS, EMAIL, PHONE, PHONE_HREF, SERVICES } from "./data";

const fieldClass =
  "w-full border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";

const TIME_WINDOWS = [
  "First available",
  "Morning (7–10 AM)",
  "Midday (10 AM–1 PM)",
  "Afternoon (1–4 PM)",
];

const CALENDLY_URL =
  "https://calendly.com/lasergradeco/free-estimate?hide_landing_page_details=1&hide_gdpr_banner=1&primary_color=c0392b";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [minDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [tab, setTab] = useState<"book" | "form">("book");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    setStatus("sending");
    try {
      const res = await fetch("https://formsubmit.co/ajax/LaserGradeCo@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Name: v("name"),
          Phone: v("phone"),
          Email: v("email"),
          Project: v("project"),
          "Preferred date": v("date") || "(none picked)",
          "Preferred time": v("time"),
          Details: v("details") || "(no details provided)",
          _subject: `Estimate booking — ${v("project") || "General"} — ${v("name")}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      // formsubmit answers 200 even when it did not send (e.g. "needs Activation").
      const answer = await res.json();
      if (!res.ok || String(answer.success) !== "true") throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Free estimate"
            title="Talk to Jason Directly"
            intro="Call for the fastest answer, or book a time below and we'll come walk the job."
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
              className="flex items-center gap-4 border border-border bg-card px-6 py-4 text-sm text-foreground transition-colors hover:border-primary"
            >
              <Mail className="h-5 w-5 shrink-0 text-earth" />
              {EMAIL}
            </a>
            <address className="flex items-center gap-4 border border-border bg-card px-6 py-4 text-sm not-italic text-foreground">
              <MapPin className="h-5 w-5 shrink-0 text-earth" />
              {ADDRESS}
            </address>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="border border-border bg-card p-6 sm:p-9">
            <div className="mb-6 grid grid-cols-2 border border-border">
              <button
                type="button"
                onClick={() => setTab("book")}
                className={`px-4 py-3 font-display text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  tab === "book" ? "bg-ink text-ink-foreground" : "bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                Book a Time
              </button>
              <button
                type="button"
                onClick={() => setTab("form")}
                className={`px-4 py-3 font-display text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  tab === "form" ? "bg-ink text-ink-foreground" : "bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                Send Details
              </button>
            </div>
            {tab === "book" ? (
              <div>
                <iframe
                  src={CALENDLY_URL}
                  title="Book a free estimate with Jason — live calendar"
                  className="h-[660px] w-full border-0"
                  loading="lazy"
                />
                <p className="mt-3 text-center text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
                  Pick an open slot — booked and confirmed instantly
                </p>
              </div>
            ) : status === "sent" ? (
              <div className="flex min-h-[24rem] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-primary" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">
                  Request Sent
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Your estimate request is in Jason&apos;s inbox. He&apos;ll call or email to
                  confirm your date and time. Need an answer sooner? Call {PHONE}.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-7 border border-border px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Book another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <h3 className="flex items-center gap-2.5 font-display text-xl font-semibold text-foreground">
                  <CalendarDays className="h-5 w-5 text-primary" />
                  Book Your Free Estimate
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
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="date" className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Preferred date
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      min={minDate}
                      required
                      suppressHydrationWarning
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="time" className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Preferred time
                    </label>
                    <select id="time" name="time" required defaultValue={TIME_WINDOWS[0]} className={fieldClass}>
                      {TIME_WINDOWS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="details" className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Brief description
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={3}
                    className={fieldClass}
                    placeholder="Tell us about the site, timeline and access."
                  />
                </div>
                {status === "error" && (
                  <p className="border border-primary/40 bg-primary/5 px-4 py-3 text-xs leading-relaxed text-foreground">
                    Please call {PHONE}.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-ink px-6 py-4 font-display text-sm font-semibold uppercase tracking-[0.16em] text-ink-foreground transition-colors hover:bg-primary disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? "Sending…" : "Book My Estimate"}
                </button>
                <p className="text-center text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
                  Jason confirms every booking personally — usually same day
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
