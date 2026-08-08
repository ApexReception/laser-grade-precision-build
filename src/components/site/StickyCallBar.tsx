import { Phone, FileText } from "lucide-react";
import { PHONE, PHONE_HREF } from "./data";

export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-[1.4fr_1fr] border-t border-ink-foreground/15 lg:hidden">
      <a
        href={PHONE_HREF}
        className="flex items-center justify-center gap-2 bg-primary py-4 font-display text-sm font-semibold uppercase tracking-[0.12em] text-primary-foreground"
      >
        <Phone className="h-4 w-4 shrink-0" /> Call {PHONE}
      </a>
      <a
        href="#contact"
        className="flex items-center justify-center gap-2 bg-ink py-4 font-display text-sm font-semibold uppercase tracking-[0.12em] text-ink-foreground"
      >
        <FileText className="h-4 w-4 shrink-0" /> Estimate
      </a>
    </div>
  );
}