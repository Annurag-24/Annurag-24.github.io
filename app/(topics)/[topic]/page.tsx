import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { RelatedReading } from "@/components/ui/RelatedReading";
import { CaseCard } from "@/components/work/CaseCard";
import { photo, profile, site } from "@/content/profile";
import { getTopic, topics } from "@/content/topics";
import { caseStudies } from "@/content/work";
import { formatDate } from "@/lib/format";
import { ogImage } from "@/lib/og";
import { topicPath } from "@/lib/routes";
import { buildTopicSchema, serializeJsonLd } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[topic]">): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return {};
  const path = topicPath(topic.slug);
  return {
    title: topic.title,
    description: topic.description,
    alternates: { canonical: path, types: { "text/markdown": `/md/${topic.slug}.md` } },
    openGraph: {
      type: "profile",
      url: path,
      siteName: site.name,
      locale: site.locale,
      title: `${topic.title} | ${profile.name}`,
      description: topic.description,
      images: [ogImage(topic.slug, topic.h1)],
    },
    twitter: { card: "summary_large_image", title: `${topic.title} | ${profile.name}`, description: topic.description, images: [`/og/${topic.slug}.jpg`] },
  };
}

export default async function TopicPage({ params }: PageProps<"/[topic]">) {
  const { topic: slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();
  const studies = caseStudies.filter(topic.matches);
  const others = topics.filter((t) => t.slug !== topic.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildTopicSchema(topic, studies)) }} />
      <Header />
      <main id="main" className="pt-28 pb-10">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-soft">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-cream">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-cream">{topic.h1}</li>
            </ol>
          </nav>

          <header className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-[64ch]">
              <h1 className="font-display text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{topic.h1}</h1>
              {topic.intro.map((p, i) => (
                <p key={p.slice(0, 20)} className={i === 0 ? "mt-6 text-[clamp(1.1rem,1.5vw,1.3rem)] leading-relaxed text-cream" : "mt-4 leading-relaxed text-soft"}>
                  {p}
                </p>
              ))}
              <p className="mt-5 text-sm text-soft">
                Updated <time dateTime={site.lastUpdated}>{formatDate(site.lastUpdated)}</time>
              </p>
            </div>
            <picture className="hidden lg:block">
              <source srcSet={photo.small} type="image/webp" />
              <img src={photo.src} alt={photo.alt} width={200} height={200} loading="lazy" decoding="async" className="size-48 rounded-[32px] border border-line object-cover" />
            </picture>
          </header>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {topic.sections.map((s) => (
              <section key={s.heading} className="rounded-[26px] border border-line bg-ink-2 p-7">
                <h2 className="font-display text-2xl font-semibold tracking-tight">{s.heading}</h2>
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-soft marker:text-coral">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <section aria-labelledby="topic-work" className="mt-20">
            <h2 id="topic-work" className="font-display text-[clamp(1.9rem,3.5vw,2.8rem)] font-semibold tracking-tight">
              Case studies
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {studies.map((study, i) => (
                <CaseCard key={study.id} study={study} delay={i % 2 ? 0.1 : 0} wide={false} />
              ))}
            </div>
          </section>

          <section aria-labelledby="topic-faq" className="mt-20 max-w-[820px]">
            <h2 id="topic-faq" className="font-display text-[clamp(1.9rem,3.5vw,2.8rem)] font-semibold tracking-tight">
              Questions people ask
            </h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {topic.faqs.map((f) => (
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

          <RelatedReading path={topicPath(topic.slug)} className="mt-16 max-w-[820px]" />

          <nav aria-label="More expertise" className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-line py-10">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-soft">
              {others.map((t) => (
                <Link key={t.slug} href={topicPath(t.slug)} className="font-semibold hover:text-cream">
                  {t.h1}
                </Link>
              ))}
              <Link href="/work/" className="font-semibold hover:text-cream">All case studies</Link>
            </div>
            <ButtonLink href="/work-with-me/" variant="solid">Hire me for your project</ButtonLink>
          </nav>
        </Container>
      </main>
      <Footer />
    </>
  );
}
