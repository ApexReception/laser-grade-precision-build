import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  inverted = false,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  inverted?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <span className="laser-rule mb-6 block w-28" />
      <p
        className={cn(
          "mb-3 text-[0.68rem] font-medium uppercase tracking-[0.32em]",
          inverted ? "text-sand" : "text-earth",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-display text-3xl font-semibold leading-[1.02] sm:text-5xl",
          inverted ? "text-ink-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed",
            inverted ? "text-ink-foreground/70" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}