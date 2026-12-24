import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost, relatedBlogPosts } from "@/content/blog";
import { photo, profile, site } from "@/content/profile";
import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { RelatedReading } from "@/components/ui/RelatedReading";
import { Reveal } from "@/components/ui/Reveal";
import { formatDate } from "@/lib/format";
import { ogImage } from "@/lib/og";
import { BLOG_INDEX_PATH, blogPath } from "@/lib/routes";
import { buildBlogPostSchema, serializeJsonLd } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const path = blogPath(post.slug);
  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: path, types: { "text/markdown": `/md/blog-${post.slug}.md` } },
    openGraph: {
      type: "article",
      url: path,
      siteName: site.name,
      locale: site.locale,
      title: `${post.title} | ${profile.name}`,
      description: post.metaDescription,
      authors: [site.url],
      publishedTime: post.publishedAt,
      modifiedTime: post.publishedAt,
      tags: [...post.tags],
      images: [ogImage(`blog-${post.slug}`, post.h1)],
    },
    twitter: { card: "summary_large_image", title: `${post.title} | ${profile.name}`, description: post.metaDescription, images: [`/og/blog-${post.slug}.jpg`] },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const index = blogPosts.findIndex((p) => p.slug === post.slug);
  const next = blogPosts[(index + 1) % blogPosts.length];
  const related = relatedBlogPosts(post);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBlogPostSchema(post)) }} />
      <Header />
      <main id="main" className="pt-28">
        <Container as="article" className="max-w-[880px]">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-soft">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-cream">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={BLOG_INDEX_PATH} className="hover:text-cream">Blog</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-cream">{post.title}</li>
            </ol>
          </nav>

          <header>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
            <h1 className="font-display mt-4 text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.04em]">{post.h1}</h1>
            <p className="mt-6 flex items-center gap-3 text-sm text-soft">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset */}
              <img src={photo.avatar} alt="" width={36} height={36} loading="lazy" decoding="async" className="size-9 rounded-full object-cover" />
              <span>
                By <Link href="/#about" className="font-semibold text-cream hover:text-coral">{profile.name}</Link>, {profile.role}.{" "}
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>.
              </span>
            </p>
          </header>

          <div className="prose-post mt-12 space-y-6 leading-relaxed text-soft">
            {post.body.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <Reveal key={i} as="div" className="pt-4">
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-cream sm:text-3xl">{block.text}</h2>
                  </Reveal>
                );
              }
              if (block.type === "list") {
                return (
                  <Reveal key={i} as="div">
                    <ul className="list-disc space-y-3 pl-5 marker:text-coral">
                      {block.items.map((item) => (
                        <li key={item.slice(0, 24)}>{item}</li>
                      ))}
                    </ul>
                  </Reveal>
                );
              }
              return (
                <Reveal key={i} as="div">
                  <p>{block.text}</p>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 rounded-[24px] border border-line bg-ink-2 p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold">Need something like this built?</h2>
            <p className="mt-2 text-soft">I take on mobile and full-stack projects, fixed-scope or hourly, remote worldwide or on-site in Mumbai.</p>
            <ButtonLink href="/work-with-me/#brief" variant="solid" className="mt-5">
              Hire me for your project
            </ButtonLink>
          </div>

          <RelatedReading path={blogPath(post.slug)} className="mt-16 max-w-[820px]" />

          {related.length ? (
            <section aria-labelledby="related-posts" className="mt-16">
              <h2 id="related-posts" className="font-display text-2xl font-semibold tracking-tight">More posts</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link href={blogPath(r.slug)} className="group block h-full rounded-[22px] border border-line bg-card p-5 transition-colors hover:border-coral/60">
                      <span className="font-display block text-lg font-semibold group-hover:text-coral">{r.h1}</span>
                      <span className="mt-2 block text-sm text-soft">{r.tags.join(", ")}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <nav aria-label="More posts" className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line py-10">
            <Link href={BLOG_INDEX_PATH} className="font-semibold text-soft hover:text-cream">
              All posts
            </Link>
            <Link href={blogPath(next.slug)} className="group text-right">
              <span className="block text-sm text-soft">Next post</span>
              <span className="font-display text-xl font-semibold group-hover:text-coral">{next.h1}</span>
            </Link>
          </nav>
        </Container>
      </main>
      <Footer />
    </>
  );
}
