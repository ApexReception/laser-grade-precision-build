import { useRef, useState } from "react";

export function BeforeAfter({
  before,
  after,
  label,
}: {
  before: string;
  after: string;
  label: string;
}) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement | null>(null);

  const move = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={ref}
      className="group relative aspect-4/3 w-full select-none overflow-hidden bg-ink"
      onPointerMove={(e) => e.buttons === 1 && move(e.clientX)}
      onPointerDown={(e) => move(e.clientX)}
    >
      <img
        src={after}
        alt={`${label} — after restoration`}
        loading="lazy"
        width={1200}
        height={900}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img
          src={before}
          alt={`${label} — before work`}
          loading="lazy"
          width={1200}
          height={900}
          className="h-full w-full object-cover"
          style={{ width: ref.current?.clientWidth ?? "100%", maxWidth: "none" }}
        />
      </div>

      <div
        className="absolute inset-y-0 w-0.5 bg-primary"
        style={{ left: `${pos}%` }}
        aria-hidden
      />
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${label} before and after slider`}
        className="absolute inset-x-0 bottom-4 mx-auto w-[80%] cursor-ew-resize accent-primary"
      />
      <span className="absolute left-3 top-3 bg-ink/80 px-2 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-ink-foreground">
        Before
      </span>
      <span className="absolute right-3 top-3 bg-ink/80 px-2 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-ink-foreground">
        After
      </span>
    </div>
  );
}