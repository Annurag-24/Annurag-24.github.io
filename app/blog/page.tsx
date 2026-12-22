import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/content/blog";
import { profile, site } from "@/content/profile";
import { PostCard } from "@/components/blog/PostCard";
import { CursorRing } from "@/components/chrome/CursorRing";
import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { Container } from "@/components/ui/Container";
import { ogImage } from "@/lib/og";
import { BLOG_INDEX_PATH } from "@/lib/routes";
import { buildBlogIndexSchema, serializeJsonLd } from "@/lib/schema";

const TITLE = "Blog: Mobile Development Notes";
const DESCRIPTION =
  "Notes on native Android and iOS, Flutter and React Native, written from apps I've actually built: architecture, integrations and process.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: BLOG_INDEX_PATH, types: { "text/markdown": "/md/blog.md" } },
  openGraph: {
    type: "website",
    url: BLOG_INDEX_PATH,
    siteName: site.name,
    locale: site.locale,
    title: `${TITLE} | ${profile.name}`,
    description: DESCRIPTION,
    images: [ogImage("blog", "Blog by Anurag Singh")],
  },
  twitter: { card: "summary_large_image", title: `${TITLE} | ${profile.name}`, description: DESCRIPTION, images: ["/og/blog.jpg"] },
};

export default function BlogIndexPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBlogIndexSchema()) }} />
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
              <li aria-current="page" className="text-cream">Blog</li>
            </ol>
          </nav>
          <header className="max-w-[62ch]">
            <h1 className="font-display text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              Blog
            </h1>
            <p className="mt-6 text-[clamp(1.1rem,1.5vw,1.3rem)] leading-relaxed text-soft">
              Notes on native Android and iOS, Flutter and React Native, written from apps I&apos;ve actually built: architecture
              decisions, integrations, and how I run a project.
            </p>
          </header>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {blogPosts.map((post, i) => (
              <PostCard key={post.id} post={post} delay={i % 2 ? 0.1 : 0} />
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
