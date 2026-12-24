import { cn } from "@/lib/cn";

type CrabProps = {
  walking?: boolean;
  /** Turns off idle motion, for static logo use. */
  still?: boolean;
  className?: string;
  title?: string;
};

const LINE = "#17181d";
const BODY = "#c2381a";
const EYE = "#ffffff";
const CLAW = "M0,0 L9.3,-19.9 A22,22 0 1,1 -9.3,-19.9 Z";
const LEGS =
  "M62,118 Q36,124 26,146 M66,130 Q44,142 40,166 M78,138 Q64,154 64,176 M178,118 Q204,124 214,146 M174,130 Q196,142 200,166 M162,138 Q176,154 176,176";

const stroke = { fill: "none", stroke: LINE, strokeWidth: 8, strokeLinecap: "round" as const };
const shell = { fill: BODY, stroke: LINE, strokeWidth: 7, strokeLinejoin: "round" as const };

/** Dart, the portfolio mascot, used as the logo mark and on the 404 page. Motion comes from CSS classes in globals.css. */
export function Crab({ walking = false, still = false, className, title }: CrabProps) {
  return (
    <svg
      viewBox="-40 -30 320 230"
      className={cn("crab block overflow-visible", still && "crab-still", className)}
      data-walking={walking}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g className="crab-bob">
        <path className="crab-legs" d={LEGS} {...stroke} />
        <path d="M72,104 Q44,96 40,72 M168,104 Q196,96 200,72" {...stroke} />
        <g className="crab-claw-l">
          <path transform="translate(38,58) rotate(-22)" d={CLAW} {...shell} />
        </g>
        <g className="crab-claw-r">
          <path transform="translate(202,58) rotate(22)" d={CLAW} {...shell} />
        </g>
        <path d="M104,80 L96,54 M136,80 L144,54" {...stroke} />
        <ellipse cx={120} cy={118} rx={64} ry={44} {...shell} />
        <path d="M80,102 Q100,84 132,86" fill="none" stroke="rgb(255 255 255 / 0.5)" strokeWidth={7} strokeLinecap="round" />
        <path d="M106,124 Q120,137 134,124" fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
        {[94, 146].map((x) => (
          <g key={x} className="crab-eye">
            <circle cx={x} cy={40} r={18} fill={EYE} stroke={LINE} strokeWidth={6} />
            <circle cx={x + 2} cy={42} r={8} fill={LINE} />
            <circle cx={x + 5} cy={39} r={2.5} fill="#fff" />
          </g>
        ))}
      </g>
    </svg>
  );
}
