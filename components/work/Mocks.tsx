import type { MockKind } from "@/content/types";
import { cn } from "@/lib/cn";
import s from "./mocks.module.css";

/** Fixed QR pattern (finder squares plus a deterministic fill) so SSR matches the client. */
const QR = Array.from({ length: 81 }, (_, i) => {
  const r = Math.floor(i / 9);
  const c = i % 9;
  const finder = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
  if (finder) return r % 6 === 1 && c % 6 === 1;
  return (i * 37 + 11) % 7 < 3;
});

function Payments() {
  return (
    <>
      <div className={s.phone}>
        <span className={s.notch} />
        <div className={s.qr}>
          {QR.map((off, i) => (
            <i key={i} data-off={off} />
          ))}
        </div>
        <div className={s.pay}>Tap to pay</div>
      </div>
      <svg className={s.nfc} viewBox="0 0 90 120" aria-hidden>
        <path d="M14,40 Q28,60 14,80" />
        <path d="M34,24 Q58,60 34,96" />
        <path d="M56,8 Q90,60 56,112" />
      </svg>
      <span className={s.toast}>Payment approved</span>
    </>
  );
}

function Kyc() {
  return (
    <>
      <div className={s.card}>
        <div className={s.avatar} />
        <div className={s.lines}>
          {["90%", "70%", "80%", "45%"].map((w, i) => (
            <i key={w} style={{ width: w, opacity: i === 0 ? 1 : undefined }} />
          ))}
        </div>
        <div className={s.scan} />
      </div>
      <div className={s.verified}>
        <svg viewBox="0 0 24 24" width={26} fill="none" stroke="#0F1014" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12l5 5 9-10" />
        </svg>
      </div>
    </>
  );
}

function Vitals() {
  return (
    <>
      <div className={s.grid} />
      <span className={s.pill}>Offline sync on</span>
      <svg className={s.ecg} viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden>
        <path d="M0,70 L60,70 L75,60 L90,70 L110,70 L122,20 L136,110 L150,70 L190,70 L205,58 L220,70 L270,70 L282,20 L296,110 L310,70 L350,70 L365,60 L380,70 L400,70" />
      </svg>
    </>
  );
}

const NODES = [
  { label: "Warehouse", d: "M3 21V9l9-5 9 5v12M8 21v-7h8v7", left: "7%", delay: "0s" },
  { label: "In transit", d: "M3 7h11v10H3zM14 11h4l3 3v3h-7M7 18a2 2 0 1 0 0 .01M17 18a2 2 0 1 0 0 .01", left: "50%", delay: "1.6s" },
  { label: "Store", d: "M4 9l2-5h12l2 5M4 9v11h16V9M4 9h16", left: "93%", delay: "3.2s" },
];

function Shipment() {
  return (
    <div className={s.route}>
      <div className={s.track} />
      {NODES.map((n) => (
        <div key={n.label} className={s.node} style={{ left: n.left, animationDelay: n.delay }}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d={n.d} />
          </svg>
          <span>{n.label}</span>
        </div>
      ))}
      <div className={s.parcel} />
    </div>
  );
}

const MESSAGES = ["#FF6A4D", "#B8C9B4", "#F4EFE6", "#FF6A4D", "#B8C9B4"];

function Feed() {
  const rows = [...MESSAGES, ...MESSAGES];
  return (
    <div className={s.feed}>
      <div className={s.column}>
        {rows.map((c, i) => (
          <div key={i} className={s.message}>
            <i style={{ background: c }} />
            <span style={{ maxWidth: `${50 + ((i * 17) % 40)}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}

const REQUESTS = [
  { method: "GET", path: "52%", status: "200" },
  { method: "POST", path: "68%", status: "201" },
  { method: "GET", path: "40%", status: "200" },
  { method: "PUT", path: "60%", status: "409" },
  { method: "GET", path: "46%", status: "200" },
];

function Inspector() {
  return (
    <div className={s.window}>
      <div className={s.titlebar}>
        <i />
        <i />
        <i />
        <span>Network</span>
      </div>
      {REQUESTS.map((r, i) => (
        <div key={i} className={s.request} style={{ animationDelay: `${i * 0.6}s` }}>
          <b>{r.method}</b>
          <span style={{ width: r.path }} />
          <em data-error={r.status.startsWith("4")}>{r.status}</em>
        </div>
      ))}
    </div>
  );
}

function Route() {
  return (
    <div className={s.map}>
      <svg viewBox="0 0 300 200" aria-hidden>
        <path className={s.road} d="M20,170 C70,150 60,90 120,90 S190,40 280,30" />
        <path className={s.trip} d="M20,170 C70,150 60,90 120,90 S190,40 280,30" />
      </svg>
      <span className={s.pinStart} />
      <span className={s.pinEnd} />
      <span className={s.eta}>Driver on the way</span>
    </div>
  );
}

const BARS = [38, 52, 46, 64, 58, 72, 68, 84];

function Chart() {
  return (
    <div className={s.chartCard}>
      <span className={s.chartLabel}>This month</span>
      <div className={s.bars}>
        {BARS.map((h, i) => (
          <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  );
}

const SWATCHES = ["#FF6A4D", "#B8C9B4", "#F4EFE6", "#6E7F8D", "#C9A27E", "#2E3A46", "#E8C6B8", "#8FA39A", "#D9D2C5"];

function Swatches() {
  return (
    <div className={s.swatches}>
      {SWATCHES.map((c, i) => (
        <i key={c} style={{ backgroundColor: c, animationDelay: `${i * 0.25}s` }} />
      ))}
      <span className={s.added}>Added to order</span>
    </div>
  );
}

const SCREENS: Record<MockKind, () => React.JSX.Element> = {
  payments: Payments,
  kyc: Kyc,
  vitals: Vitals,
  shipment: Shipment,
  feed: Feed,
  inspector: Inspector,
  route: Route,
  chart: Chart,
  swatches: Swatches,
};

/** The animated illustration for a case study. Decorative only. */
export function MockScreen({ kind, className }: { kind: MockKind; className?: string }) {
  const Screen = SCREENS[kind];
  return (
    <div className={cn(s.stage, className)} aria-hidden>
      <Screen />
    </div>
  );
}
