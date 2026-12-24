import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { Container } from "@/components/ui/Container";
import { Chip } from "@/components/ui/Chip";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { RelatedReading } from "@/components/ui/RelatedReading";
import { Reveal } from "@/components/ui/Reveal";
import { MockScreen } from "@/components/work/Mocks";
import { photo, profile, site } from "@/content/profile";
import { topics } from "@/content/topics";
import { caseStudies, getCaseStudy, relatedCaseStudies, seoTitle } from "@/content/work";
import { formatDate } from "@/lib/format";
import { ogImage } from "@/lib/og";
import { WORK_INDEX_PATH, topicPath, workPath } from "@/lib/routes";
import { buildCaseStudySchema, serializeJsonLd } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const path = workPath(study.slug);
  const title = seoTitle(study);
  return {
    title,
    description: study.metaDescription,
    alternates: { canonical: path, types: { "text/markdown": `/md/work-${study.slug}.md` } },
    openGraph: {
      type: "article",
      url: path,
      siteName: site.name,
      locale: site.locale,
      title: `${title} | ${profile.name}`,
      description: study.metaDescription,
      authors: [site.url],
      modifiedTime: site.lastUpdated,
      tags: [...study.stack],
      images: [ogImage(`work-${study.slug}`, study.title)],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${profile.name}`, description: study.metaDescription, images: [`/og/work-${study.slug}.jpg`] },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((c) => c.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  const { page } = study;
  const related = relatedCaseStudies(study);
  const hubs = topics.filter((t) => t.kind === "service" && t.matches(study));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildCaseStudySchema(study)) }} />
      <Header />
      <main id="main" className="pt-28">
        <Container as="article" className="max-w-[1080px]">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-soft">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-cream">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={WORK_INDEX_PATH} className="hover:text-cream">Work</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-cream">{study.title}</li>
            </ol>
          </nav>

          <header>
            <p className="text-sm font-semibold text-coral">{study.domain}</p>
            <h1 className="font-display mt-3 text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{study.title}</h1>
            <p className="mt-6 max-w-[62ch] text-[clamp(1.1rem,1.5vw,1.3rem)] leading-relaxed text-soft">{page.overview}</p>
            <p className="mt-5 flex items-center gap-3 text-sm text-soft">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset */}
              <img src={photo.avatar} alt="" width={36} height={36} loading="lazy" decoding="async" className="size-9 rounded-full object-cover" />
              <span>
              By <Link href="/#about" className="font-semibold text-cream hover:text-coral">{profile.name}</Link>, {profile.role}. Updated{" "}
              <time dateTime={site.lastUpdated}>{formatDate(site.lastUpdated)}</time>.
              </span>
            </p>
          </header>

          <section aria-labelledby="key-facts" className="mt-10 rounded-[24px] border border-line bg-ink-2 p-6 sm:p-8">
            <h2 id="key-facts" className="text-sm font-semibold text-coral">Key facts</h2>
            <p className="mt-2 text-lg leading-relaxed text-cream">{study.summary}</p>
            <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-soft">Industry</dt>
                <dd className="mt-1 font-semibold text-cream">{study.domain}</dd>
              </div>
              <div>
                <dt className="text-soft">Stack</dt>
                <dd className="mt-1 font-semibold text-cream">{study.stack.join(", ")}</dd>
              </div>
              <div>
                <dt className="text-soft">My role</dt>
                <dd className="mt-1 font-semibold text-cream">{study.role}</dd>
              </div>
            </dl>
          </section>

          {study.screenshots?.length ? (
            <section aria-label="Screenshots" className="mt-10 flex gap-4 overflow-x-auto rounded-[30px] border border-line bg-ink-2 p-4 sm:p-6">
              {study.screenshots.map((shot) => (
                <figure key={shot.src} className="shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset */}
                  <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" className="h-[420px] w-auto rounded-2xl border border-line" />
                  <figcaption className="mt-2 max-w-[24ch] text-sm text-soft">{shot.caption}</figcaption>
                </figure>
              ))}
            </section>
          ) : (
            <>
              <MockScreen kind={study.mock} className="mt-10 min-h-[340px] rounded-[30px] border border-line" />
              <p className="mt-3 text-sm text-soft">Illustration, not a product screenshot.</p>
            </>
          )}

          <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="space-y-12">
              <Reveal as="div">
                <h2 className="font-display text-3xl font-semibold tracking-tight">The challenge</h2>
                <p className="mt-4 leading-relaxed text-soft">{page.challenge}</p>
              </Reveal>
              <Reveal as="div">
                <h2 className="font-display text-3xl font-semibold tracking-tight">What I built</h2>
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-soft marker:text-coral">
                  {page.approach.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </Reveal>
              {study.outcome ? (
                <Reveal as="div">
                  <h2 className="font-display text-3xl font-semibold tracking-tight">Outcome</h2>
                  <p className="mt-4 leading-relaxed text-soft">{study.outcome}</p>
                </Reveal>
              ) : null}
              <Reveal as="div">
                <h2 className="font-display text-3xl font-semibold tracking-tight">Key decisions</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {page.decisions.map((d) => (
                    <section key={d.title} className="rounded-[22px] border border-line bg-card p-6">
                      <h3 className="font-display text-xl font-semibold">{d.title}</h3>
                      <p className="mt-2 text-soft">{d.body}</p>
                    </section>
                  ))}
                </div>
              </Reveal>
            </div>

            <aside className="h-fit space-y-6 rounded-[24px] border border-line bg-ink-2 p-6 lg:sticky lg:top-28">
              <div>
                <h2 className="text-sm font-semibold text-coral">My role</h2>
                <p className="mt-1.5 text-cream">{study.role}</p>
              </div>
              <div>
                <h2 className="text-sm font-semibold text-coral">Stack</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {study.stack.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              </div>
              {study.repository ? (
                <div>
                  <h2 className="text-sm font-semibold text-coral">Source code</h2>
                  <a href={study.repository.url} rel="noreferrer" className="mt-1.5 inline-block font-semibold text-cream underline decoration-coral underline-offset-4 hover:text-coral">
                    {study.repository.url.replace("https://github.com/", "")} on GitHub
                  </a>
                  <p className="mt-1 text-sm text-soft">{study.repository.license} licence</p>
                </div>
              ) : null}
              <ButtonLink href="/work-with-me/#brief" variant="solid" className="w-full">
                Hire me for something similar
              </ButtonLink>
            </aside>
          </div>

          <RelatedReading path={workPath(study.slug)} className="mt-20 max-w-[820px]" />

          {related.length ? (
            <section aria-labelledby="related" className="mt-20">
              <h2 id="related" className="font-display text-3xl font-semibold tracking-tight">Related case studies</h2>
              <ul className="mt-6 grid gap-4 md:grid-cols-3">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link href={workPath(r.slug)} className="group block h-full rounded-[22px] border border-line bg-card p-6 transition-colors hover:border-coral/60">
                      <span className="text-sm font-semibold text-coral">{r.domain}</span>
                      <span className="mt-2 block font-display text-xl font-semibold group-hover:text-coral">{r.title}</span>
                      <span className="mt-2 block text-sm text-soft">{r.stack.join(", ")}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {hubs.length ? (
                <p className="mt-6 text-soft">
                  More:{" "}
                  {hubs.map((t, i) => (
                    <span key={t.slug}>
                      {i ? ", " : ""}
                      <Link href={topicPath(t.slug)} className="font-semibold text-cream underline decoration-coral underline-offset-4 hover:text-coral">
                        {t.h1}
                      </Link>
                    </span>
                  ))}
                </p>
              ) : null}
            </section>
          ) : null}

          <nav aria-label="More work" className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line py-10">
            <Link href={WORK_INDEX_PATH} className="font-semibold text-soft hover:text-cream">
              All work
            </Link>
            <Link href={workPath(next.slug)} className="group text-right">
              <span className="block text-sm text-soft">Next case study</span>
              <span className="font-display text-2xl font-semibold group-hover:text-coral">{next.title}</span>
            </Link>
          </nav>
        </Container>
      </main>
      <Footer />
    </>
  );
}
