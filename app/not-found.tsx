import Link from "next/link";
import { Crab } from "@/components/mascot/Crab";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-svh place-content-center justify-items-center gap-5 px-6 text-center">
      <Crab walking title="Dart, a crab mascot" className="w-[min(240px,60vw)]" />
      <h1 className="font-display text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-none tracking-[-0.04em]">Dart looked everywhere.</h1>
      <p className="max-w-[28em] text-soft">This page isn&apos;t here. It may have moved sideways.</p>
      <Link href="/" className="inline-flex min-h-12 items-center rounded-full bg-coral px-6 font-semibold text-ink transition-colors hover:bg-cream">
        Back to the portfolio
      </Link>
    </main>
  );
}
