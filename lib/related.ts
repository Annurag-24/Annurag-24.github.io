import { blogPosts } from "@/content/blog";
import { crossLinksFor } from "@/content/crosslinks";
import { topics } from "@/content/topics";
import { caseStudies } from "@/content/work";
import { blogPath, EXPERIENCE_PATH, topicPath, workPath } from "@/lib/routes";

const labels = new Map<string, string>([
  [EXPERIENCE_PATH, "Experience"],
  ...topics.map((t) => [topicPath(t.slug), t.h1] as [string, string]),
  ...caseStudies.map((c) => [workPath(c.slug), c.title] as [string, string]),
  ...blogPosts.map((p) => [blogPath(p.slug), p.h1] as [string, string]),
]);

export const pageLabel = (href: string) => labels.get(href);

export type RelatedLink = { href: string; label: string; why: string };

export function relatedLinks(path: string): RelatedLink[] {
  return crossLinksFor(path).flatMap((l) => {
    const label = labels.get(l.href);
    return label ? [{ ...l, label }] : [];
  });
}
