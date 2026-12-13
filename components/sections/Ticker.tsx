import { ticker } from "@/content/profile";

/** Two crossing marquee bands: the stack, then the delivery loop. */
export function Ticker() {
  const stack = [...ticker.stack, ...ticker.stack];
  const loop = [...ticker.process, ...ticker.process, ...ticker.process, ...ticker.process];
  return (
    <div className="relative -my-2.5 h-[clamp(170px,18vw,230px)] overflow-hidden">
      <p className="sr-only">
        Technologies: {ticker.stack.join(", ")}. Process: {ticker.process.join(", ")}.
      </p>
      <Band items={stack} className="top-[8%] z-10 -rotate-[2.5deg] bg-coral text-ink shadow-[0_20px_50px_-20px_rgb(255_106_77/0.6)]" />
      <Band
        items={loop}
        reverse
        className="top-1/2 rotate-2 border-y border-line bg-ink-2 text-transparent [-webkit-text-stroke:1.2px_rgb(244_239_230/0.55)]"
      />
    </div>
  );
}

function Band({ items, className, reverse }: { items: string[]; className: string; reverse?: boolean }) {
  return (
    <div aria-hidden className={`absolute -left-[5%] w-[110%] overflow-hidden py-[18px] ${className}`}>
      <div
        className="flex w-max animate-marquee"
        style={reverse ? { animationDirection: "reverse", animationDuration: "44s" } : undefined}
      >
        {items.map((t, i) => (
          <span key={i} className="font-display flex items-center whitespace-nowrap text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-none tracking-tight">
            {t}
            <span className="mx-7 text-[0.6em] text-coral [-webkit-text-stroke:0] [.bg-coral_&]:text-ink">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
