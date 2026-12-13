/**
 * A static SVG string of Dart, for places React components can't render:
 * the generated Open Graph image.
 */
export function crabSvg({ phone = false, dash = false } = {}): string {
  const line = "#F4EFE6";
  const body = "#FF6A4D";
  const claw = "M0,0 L9.3,-19.9 A22,22 0 1,1 -9.3,-19.9 Z";
  const s = `fill="none" stroke="${line}" stroke-width="8" stroke-linecap="round"`;
  const c = `fill="${body}" stroke="${line}" stroke-width="7" stroke-linejoin="round"`;
  const eye = (x: number) =>
    `<circle cx="${x}" cy="40" r="18" fill="#F4EFE6" stroke="${line}" stroke-width="6"/><circle cx="${x + 2}" cy="42" r="8" fill="#0F1014"/><circle cx="${x + 5}" cy="39" r="2.5" fill="#fff"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -30 320 230">${
    dash ? `<path d="M-30,98 L-10,98 M-34,116 L-14,116 M-28,134 L-8,134" fill="none" stroke="#FF6A4D" stroke-width="8" stroke-linecap="round"/>` : ""
  }<path ${s} d="M62,118 Q36,124 26,146 M66,130 Q44,142 40,166 M78,138 Q64,154 64,176 M178,118 Q204,124 214,146 M174,130 Q196,142 200,166 M162,138 Q176,154 176,176"/><path ${s} d="M72,104 Q44,96 40,72 M168,104 Q196,96 200,72"/><path ${c} transform="translate(38,58) rotate(-22)" d="${claw}"/>${
    phone
      ? `<g transform="translate(216,30) rotate(18)"><rect x="-18" y="-31" width="36" height="58" rx="8" fill="#F4EFE6"/><rect x="-13" y="-24" width="26" height="42" rx="3" fill="#0F1014"/><circle cx="0" cy="-5" r="5" fill="#FF6A4D"/></g>`
      : ""
  }<path ${c} transform="translate(202,58) rotate(22)" d="${claw}"/><path ${s} d="M104,80 L96,54 M136,80 L144,54"/><ellipse ${c} cx="120" cy="118" rx="64" ry="44"/><path d="M80,102 Q100,84 132,86" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="7" stroke-linecap="round"/><path d="M106,124 Q120,137 134,124" fill="none" stroke="${line}" stroke-width="6" stroke-linecap="round"/>${eye(94)}${eye(146)}</svg>`;
}
