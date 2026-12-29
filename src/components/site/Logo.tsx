import { cn } from "@/lib/utils";

export function Logo({
  className,
  tagline = false,
  size = "md",
}: {
  className?: string;
  tagline?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl sm:text-5xl",
  } as const;

  return (
    <div className={cn("relative inline-block select-none", className)}>
      <span
        className={cn(
          "relative block font-display font-semibold uppercase leading-none tracking-[0.14em]",
          sizes[size],
        )}
      >
        Laser Grade
        <span
          aria-hidden
          className="laser-strike absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-primary"
        />
      </span>
      {tagline ? (
        <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.32em] text-muted-foreground sm:text-xs">
          Grading · Excavation · Sitework
        </span>
      ) : null}
    </div>
  );
}