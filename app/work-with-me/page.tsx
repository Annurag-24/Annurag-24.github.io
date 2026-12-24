import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { InquiryForm } from "@/components/hire/InquiryForm";
import { Container } from "@/components/ui/Container";
import { RoleBridge } from "@/components/ui/RoleBridge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CaseCard } from "@/components/work/CaseCard";
import { hire } from "@/content/hire";
import { photo, profile, site } from "@/content/profile";
import { topics } from "@/content/topics";
import { homeCaseStudies } from "@/content/work";
import { whatsappUrl } from "@/lib/contact";
import { formatDate } from "@/lib/format";
import { ogImage } from "@/lib/og";
import { topicPath } from "@/lib/routes";
import { buildHireSchema, serializeJsonLd } from "@/lib/schema";

const PATH = `/${hire.slug}/`;

export const metadata: Metadata = {
  title: hire.title,
  description: hire.description,
  alternates: { canonical: PATH, types: { "text/markdown": `/md/${hire.slug}.md` } },
  openGraph: {
    type: "profile",
    url: PATH,
    siteName: site.name,
    locale: site.locale,
    title: `${hire.title} | ${profile.name}`,
    description: hire.description,
    images: [ogImage(hire.slug, hire.h1)],
  },
  twitter: { card: "summary_large_image", title: `${hire.title} | ${profile.name}`, description: hire.description, images: [`/og/${hire.slug}.jpg`] },
};

const H2 = "font-display text-[clamp(1.9rem,3.5vw,2.8rem)] font-semibold tracking-tight";

export default function HirePage() {
  const wa = whatsappUrl();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildHireSchema()) }} />
      <Header />
      <main id="main" className="pt-28 pb-10">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-soft">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-cream">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-cream">Work with me</li>
            </ol>
          </nav>

          <RoleBridge className="mb-10" />

          <header className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-[66ch]">
              <p className="inline-flex items-center gap-2 rounded-full border border-coral/50 bg-coral/10 px-4 py-1.5 text-sm font-semibold text-cream">
                <span aria-hidden className="size-2 rounded-full bg-sage" />
                {profile.freelance.status}
              </p>
              <h1 className="font-display mt-5 text-[clamp(2.4rem,5.6vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.04em]">{hire.h1}</h1>
              <p className="mt-6 text-[clamp(1.1rem,1.5vw,1.3rem)] leading-relaxed text-cream">{hire.intro}</p>
              <p className="mt-3 text-soft">{profile.freelance.detail}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="#brief" variant="solid">Send a project brief</ButtonLink>
                <ButtonLink href={wa}>WhatsApp me</ButtonLink>
                <ButtonLink href={`mailto:${profile.email}?subject=Project%20inquiry`}>Email me</ButtonLink>
              </div>
              <p className="mt-5 text-sm text-soft">
                Updated <time dateTime={site.lastUpdated}>{formatDate(site.lastUpdated)}</time>
              </p>
            </div>
            <picture className="hidden lg:block">
              <source srcSet={photo.small} type="image/webp" />
              <img src={photo.src} alt={photo.alt} width={200} height={200} loading="lazy" decoding="async" className="size-48 rounded-[32px] border border-line object-cover" />
            </picture>
          </header>

          <section aria-labelledby="services" className="mt-20">
            <h2 id="services" className={H2}>What I can do for you</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {hire.services.map((s) => (
                <article key={s.title} className="rounded-[24px] border border-line bg-card p-6">
                  <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-soft">{s.body}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 text-soft">
              In depth:{" "}
              {topics.filter((t) => t.kind === "service").map((t, i) => (
                <span key={t.slug}>
                  {i ? ", " : ""}
                  <Link href={topicPath(t.slug)} className="font-semibold text-cream underline decoration-coral underline-offset-4 hover:text-coral">
                    {t.h1}
                  </Link>
                </span>
              ))}
              .
            </p>
            <p className="mt-3 text-soft">
              Still deciding?{" "}
              {topics.filter((t) => t.kind === "guide").map((t, i) => (
                <span key={t.slug}>
                  {i ? ", " : ""}
                  <Link href={topicPath(t.slug)} className="font-semibold text-cream underline decoration-coral underline-offset-4 hover:text-coral">
                    {t.h1.replace(/\?$/, "")}
                  </Link>
                </span>
              ))}
              .
            </p>
          </section>

          <section aria-labelledby="engagements" className="mt-20">
            <h2 id="engagements" className={H2}>Ways to work together</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {hire.engagements.map((e) => (
                <article key={e.title} className="rounded-[24px] border border-line bg-ink-2 p-6">
                  <h3 className="font-display text-xl font-semibold">{e.title}</h3>
                  <p className="mt-2 leading-relaxed text-soft">{e.body}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-soft">Every quote is written and specific to your project.</p>
          </section>

          <section aria-labelledby="process" className="mt-20 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 id="process" className={H2}>How a project runs</h2>
              <ol className="mt-8 space-y-6">
                {hire.process.map((p, i) => (
                  <li key={p.title} className="grid grid-cols-[2.5rem_1fr] gap-4">
                    <span aria-hidden className="grid size-10 place-items-center rounded-full border border-coral/60 font-display font-semibold text-coral">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                      <p className="mt-1 leading-relaxed text-soft">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className={H2}>What you can count on</h2>
              <ul className="mt-8 list-disc space-y-4 pl-5 leading-relaxed text-soft marker:text-coral">
                {hire.guarantees.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="proof" className="mt-20">
            <h2 id="proof" className={H2}>Work I&apos;ve shipped</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {homeCaseStudies.slice(1, 5).map((study, i) => (
                <CaseCard key={study.id} study={study} delay={i % 2 ? 0.1 : 0} wide={false} />
              ))}
            </div>
            <Link href="/work/" className="mt-6 inline-block font-semibold text-cream underline decoration-coral underline-offset-4 hover:text-coral">
              See all case studies
            </Link>
          </section>

          <section aria-labelledby="hire-faq" className="mt-20 max-w-[820px]">
            <h2 id="hire-faq" className={H2}>Questions about projects</h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {hire.faqs.map((f) => (
                <details key={f.question} className="group py-1 [&_summary::-webkit-details-marker]:hidden" open>
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3">
                    <h3 className="font-display text-lg font-semibold">{f.question}</h3>
                    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-coral transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-5 pr-12 text-soft">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="brief" aria-labelledby="brief-title" className="mt-20 grid scroll-mt-28 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
            <div>
              <h2 id="brief-title" className={H2}>Tell me about your project</h2>
              <p className="mt-4 leading-relaxed text-soft">
                A few lines are enough. I read every brief myself and reply by email with questions or a proposal.
              </p>
              <dl className="mt-8 space-y-4">
                <div>
                  <dt className="text-sm text-soft">WhatsApp</dt>
                  <dd>
                    <a href={wa} className="font-semibold text-cream underline decoration-coral underline-offset-4 hover:text-coral">
                      {profile.whatsapp.display}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-soft">Email</dt>
                  <dd>
                    <a href={`mailto:${profile.email}?subject=Project%20inquiry`} className="font-semibold text-cream underline decoration-coral underline-offset-4 hover:text-coral">
                      {profile.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-soft">Based in</dt>
                  <dd className="font-semibold text-cream">{profile.location}, working remotely worldwide</dd>
                </div>
              </dl>
            </div>
            <InquiryForm />
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
