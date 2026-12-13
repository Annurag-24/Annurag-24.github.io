/* Dart the crab: shared SVG builder. Loaded in <head> so the loader can draw immediately. */
{
const h=document.documentElement;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
h.classList.add(still?'still':'js');
setTimeout(()=>h.classList.add('ready'),4200);
const P='M0,0 L9.3,-19.9 A22,22 0 1,1 -9.3,-19.9 Z';
const eye=(x,closed)=>`<g class="eye"><circle class="ce" cx="${x}" cy="40" r="18"/>${closed?`<path class="lid" d="M${x-10},42 Q${x},49 ${x+10},42"/>`:`<g class="pup"><circle class="cp" cx="${x+2}" cy="42" r="8"/><circle class="gl" cx="${x+5}" cy="39" r="2.5"/></g>`}</g>`;
window.crab=(o={})=>`<svg class="crab ${o.cls||''}" viewBox="-36 -8 310 204" aria-hidden="true">${o.dash?'<g class="dash"><path d="M-28,98 L-8,98"/><path d="M-32,116 L-12,116"/><path d="M-26,134 L-6,134"/></g>':''}<g class="bob"><path class="cl legs" d="M62,118 Q36,124 26,146 M66,130 Q44,142 40,166 M78,138 Q64,154 64,176 M178,118 Q204,124 214,146 M174,130 Q196,142 200,166 M162,138 Q176,154 176,176"/><path class="cl" d="M72,104 Q44,96 40,72 M168,104 Q196,96 200,72"/><g class="clawL"><path class="cb" transform="translate(38,58) rotate(-22)" d="${P}"/></g><g class="clawR">${o.phone?'<g transform="translate(216,30) rotate(18)"><rect x="-18" y="-31" width="36" height="58" rx="8" fill="#F4EFE6"/><rect x="-13" y="-24" width="26" height="42" rx="3" fill="#0F1014"/><circle cx="0" cy="-5" r="5" fill="#FF6A4D"/><circle class="ring" cx="0" cy="-5" r="5"/><rect x="-7" y="7" width="14" height="3" rx="1.5" fill="#F4EFE6"/></g>':''}<path class="cb" transform="translate(202,58) rotate(22)" d="${P}"/></g><path class="cl" d="M104,80 L96,54 M136,80 L144,54"/><ellipse class="cb" cx="120" cy="118" rx="64" ry="44"/><path class="ch" d="M80,102 Q100,84 132,86"/><path class="cl" style="stroke-width:6" d="M106,124 Q120,137 134,124"/>${eye(94,o.closed)}${eye(146,o.closed)}</g></svg>`;
}
