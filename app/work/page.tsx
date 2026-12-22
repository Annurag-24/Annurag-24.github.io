import type { Metadata } from "next";
import Link from "next/link";
import { CursorRing } from "@/components/chrome/CursorRing";
import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { Container } from "@/components/ui/Container";
import { CaseCard } from "@/components/work/CaseCard";
import { profile, site } from "@/content/profile";
import { caseStudies } from "@/content/work";
import { ogImage } from "@/lib/og";
import { WORK_INDEX_PATH } from "@/lib/routes";
import { buildWorkIndexSchema, serializeJsonLd } from "@/lib/schema";

const TITLE = "Case Studies: Mobile Apps, Flutter, React Native";
const DESCRIPTION =
  "Case studies of apps I've architected and built: FinTech, mobility, HR tech, EdTech, travel retail and SaaS, in native Android and iOS, Flutter, React Native, React and Node.js.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: WORK_INDEX_PATH, types: { "text/markdown": "/md/work.md" } },
  openGraph: {
    type: "website",
    url: WORK_INDEX_PATH,
    siteName: site.name,
    locale: site.locale,
    title: `${TITLE} | ${profile.name}`,
    description: DESCRIPTION,
    images: [ogImage("work", "Case studies by Anurag Singh")],
  },
  twitter: { card: "summary_large_image", title: `${TITLE} | ${profile.name}`, description: DESCRIPTION, images: ["/og/work.jpg"] },
};

export default function WorkIndexPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildWorkIndexSchema()) }} />
      <CursorRing />
      <Header />
      <main className="pt-28 pb-10">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-soft">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-cream">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-cream">Work</li>
            </ol>
          </nav>
          <header className="max-w-[62ch]">
            <h1 className="font-display text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              Case studies
            </h1>
            <p className="mt-6 text-[clamp(1.1rem,1.5vw,1.3rem)] leading-relaxed text-soft">
              Apps I&apos;ve architected, built and led across FinTech, mobility, HR tech, EdTech, travel retail and SaaS: Flutter and
              React Native on mobile, React on the web, and Node.js, NestJS, Django and Laravel behind them. Client and employer names
              stay private.
            </p>
          </header>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {caseStudies.map((study, i) => (
              <CaseCard key={study.id} study={study} delay={i % 2 ? 0.1 : 0} wide={false} />
            ))}
          </div>
          <p className="mt-5 text-sm text-soft">The animated screens are illustrations, not product screenshots.</p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
