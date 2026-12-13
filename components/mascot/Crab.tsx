import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

export type CrabPalette = "night" | "day" | "ink";
export type CrabMouth = "smile" | "flat" | "open";

export type CrabProps = {
  palette?: CrabPalette;
  mouth?: CrabMouth;
  /** Pupil offset in SVG units, e.g. from useEyeFollow. */
  look?: { x: number; y: number };
  sleeping?: boolean;
  phone?: boolean;
  dash?: boolean;
  walking?: boolean;
  waving?: boolean;
  /** Turns off idle motion, for static thumbnails. */
  still?: boolean;
  className?: string;
  style?: CSSProperties;
  title?: string;
};

const PALETTES: Record<CrabPalette, { line: string; body: string; mouth: string }> = {
  night: { line: "#F4EFE6", body: "#FF6A4D", mouth: "#F4EFE6" },
  day: { line: "#0F1014", body: "#FF6A4D", mouth: "#0F1014" },
  ink: { line: "#0F1014", body: "#0F1014", mouth: "#F4EFE6" },
};

const CLAW = "M0,0 L9.3,-19.9 A22,22 0 1,1 -9.3,-19.9 Z";
const LEGS =
  "M62,118 Q36,124 26,146 M66,130 Q44,142 40,166 M78,138 Q64,154 64,176 M178,118 Q204,124 214,146 M174,130 Q196,142 200,166 M162,138 Q176,154 176,176";

/**
 * Dart, the portfolio mascot. A pure SVG component: motion comes from CSS
 * classes in globals.css, and pupil tracking from the `look` prop.
 */
export function Crab({
  palette = "night",
  mouth = "smile",
  look = { x: 0, y: 0 },
  sleeping = false,
  phone = false,
  dash = false,
  walking = false,
  waving = false,
  still = false,
  className,
  style,
  title,
}: CrabProps) {
  const c = PALETTES[palette];
  const stroke = { fill: "none", stroke: c.line, strokeWidth: 8, strokeLinecap: "round" as const };
  const shell = { fill: c.body, stroke: c.line, strokeWidth: 7, strokeLinejoin: "round" as const };

  return (
    <svg
      viewBox="-40 -30 320 230"
      className={cn("crab block overflow-visible", still && "crab-still", className)}
      style={style}
      data-walking={walking}
      data-waving={waving}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {dash && (
        <g className="crab-dash" fill="none" stroke="#FF6A4D" strokeWidth={8} strokeLinecap="round">
          <path d="M-30,98 L-10,98" />
          <path d="M-34,116 L-14,116" />
          <path d="M-28,134 L-8,134" />
        </g>
      )}
      <g className="crab-bob">
        <path className="crab-legs" d={LEGS} {...stroke} />
        <path d="M72,104 Q44,96 40,72 M168,104 Q196,96 200,72" {...stroke} />
        <g className="crab-claw-l">
          <path transform="translate(38,58) rotate(-22)" d={CLAW} {...shell} />
        </g>
        <g className="crab-claw-r">
          {phone && (
            <g transform="translate(216,30) rotate(18)">
              <rect x={-18} y={-31} width={36} height={58} rx={8} fill="#F4EFE6" stroke={palette === "night" ? "none" : "#0F1014"} strokeWidth={3} />
              <rect x={-13} y={-24} width={26} height={42} rx={3} fill="#0F1014" />
              <circle cx={0} cy={-5} r={5} fill="#FF6A4D" />
            </g>
          )}
          <path transform="translate(202,58) rotate(22)" d={CLAW} {...shell} />
        </g>
        <path d="M104,80 L96,54 M136,80 L144,54" {...stroke} />
        <ellipse cx={120} cy={118} rx={64} ry={44} {...shell} />
        <path d="M80,102 Q100,84 132,86" fill="none" stroke="rgb(255 255 255 / 0.5)" strokeWidth={7} strokeLinecap="round" />
        <Mouth kind={mouth} color={c.mouth} />
        {[94, 146].map((x) => (
          <g key={x} className="crab-eye">
            <circle cx={x} cy={40} r={18} fill="#F4EFE6" stroke={c.line} strokeWidth={6} />
            {sleeping ? (
              <path d={`M${x - 10},42 Q${x},49 ${x + 10},42`} fill="none" stroke="#0F1014" strokeWidth={5} strokeLinecap="round" />
            ) : (
              <g className="crab-pupils" style={{ transform: `translate(${look.x}px, ${look.y}px)` }}>
                <circle cx={x + 2} cy={42} r={8} fill="#0F1014" />
                <circle cx={x + 5} cy={39} r={2.5} fill="#fff" />
              </g>
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}

function Mouth({ kind, color }: { kind: CrabMouth; color: string }) {
  if (kind === "flat") return <path d="M109,128 L131,128" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />;
  if (kind === "open")
    return <path d="M103,121 Q120,150 137,121 Z" fill="#0F1014" stroke={color} strokeWidth={5} strokeLinejoin="round" />;
  return <path d="M106,124 Q120,137 134,124" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />;
}
