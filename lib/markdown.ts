import { blogPosts } from "@/content/blog";
import { hire } from "@/content/hire";
import { profile, site } from "@/content/profile";
import { topics, type Topic } from "@/content/topics";
import type { BlogPost, CaseStudy } from "@/content/types";
import { caseStudies } from "@/content/work";
import { education, roles } from "@/content/experience";
import { buildLlmsTxt } from "@/lib/llms";
import { relatedLinks } from "@/lib/related";
import { EXPERIENCE_PATH, blogIndexUrl, blogPath, blogUrl, experienceUrl, topicPath, topicUrl, workIndexUrl, workPath, workUrl } from "@/lib/routes";

/**
 * Markdown twins of every public page, generated from the same typed content
 * as the HTML so they never drift. Served at /md/<name>.md and listed in
 * /sitemap.md. A content representation, not a crawler permission.
 */
const MD = (name: string) => `${site.url}/md/${name}.md`;
const footer = (htmlUrl: string) =>
  ["", "---", "", `HTML version: ${htmlUrl}`, `Author: ${profile.name}, ${profile.role}, ${profile.location}. ${profile.freelance.status}.`, `Last updated: ${site.lastUpdated}`, ""].join("\n");
const clean = (s: string) => s.replace(/\n{3,}/g, "\n\n").trim() + "\n";

function caseMd(c: CaseStudy): string {
  return clean(
    [
      `# ${c.title}`,
      "",
      `> ${c.summary}`,
      "",
      `- Industry: ${c.domain}`,
      `- Stack: ${c.stack.join(", ")}`,
      `- My role: ${c.role}`,
      ...(c.repository ? [`- Source code: ${c.repository.url} (${c.repository.license})`] : []),
      "",
      c.page.overview,
      "",
      "## The challenge",
      "",
      c.page.challenge,
      "",
      "## What I built",
      "",
      ...c.page.approach.map((a) => `- ${a}`),
      "",
      "## Key decisions",
      "",
      ...c.page.decisions.flatMap((d) => [`### ${d.title}`, "", d.body, ""]),
      ...relatedSection(workPath(c.slug)),
      `Hire me for something similar: ${site.url}/${hire.slug}/`,
      footer(workUrl(c.slug)),
    ].join("\n"),
  );
}

function topicMd(t: Topic): string {
  const studies = caseStudies.filter(t.matches);
  return clean(
    [
      `# ${t.h1}`,
      "",
      ...t.intro.flatMap((p) => [p, ""]),
      ...t.sections.flatMap((s) => [`## ${s.heading}`, "", ...s.items.map((i) => `- ${i}`), ""]),
      "## Case studies",
      "",
      ...studies.map((c) => `- [${c.title}](${MD(`work-${c.slug}`)}): ${c.summary}`),
      "",
      "## Questions people ask",
      "",
      ...t.faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
      ...relatedSection(topicPath(t.slug)),
      `Hire me: ${site.url}/${hire.slug}/`,
      footer(topicUrl(t.slug)),
    ].join("\n"),
  );
}

function hireMd(): string {
  return clean(
    [
      `# ${hire.h1}`,
      "",
      `> ${profile.freelance.status}. ${profile.freelance.detail}`,
      "",
      hire.intro,
      "",
      "## What I can do for you",
      "",
      ...hire.services.map((s) => `- **${s.title}.** ${s.body}`),
      "",
      "## Ways to work together",
      "",
      ...hire.engagements.map((e) => `- **${e.title}.** ${e.body}`),
      "",
      "Every quote is written and specific to your project. No rates are published.",
      "",
      "## How a project runs",
      "",
      ...hire.process.map((p, i) => `${i + 1}. **${p.title}.** ${p.body}`),
      "",
      "## What you can count on",
      "",
      ...hire.guarantees.map((g) => `- ${g}`),
      "",
      "## Questions clients ask",
      "",
      ...hire.faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
      "## Contact",
      "",
      `- Project form: ${site.url}/${hire.slug}/#brief`,
      `- WhatsApp: ${profile.whatsapp.display}`,
      `- Email: ${profile.email}`,
      footer(`${site.url}/${hire.slug}/`),
    ].join("\n"),
  );
}

function experienceMd(): string {
  return clean(
    [
      "# Experience",
      "",
      `${profile.name} is a ${profile.role} in ${profile.location}. ${profile.openTo}. ${profile.relocation} ${profile.relocationPreference}`,
      "",
      ...roles.flatMap((r) => [
        `## ${r.title}, ${r.company} (${r.period})`,
        "",
        ...r.highlights.map((h) => `- ${h}`),
        "",
        `Skills: ${r.skills.join(", ")}`,
        "",
      ]),
      "## Education",
      "",
      `${education.degree}, ${education.school}, ${education.period}. CGPA ${education.cgpa} out of 10.`,
      "",
      ...relatedSection(EXPERIENCE_PATH),
      footer(experienceUrl),
    ].join("\n"),
  );
}

function relatedSection(path: string): string[] {
  const links = relatedLinks(path);
  if (!links.length) return [];
  return ["## Related reading", "", ...links.map((l) => `- [${l.label}](${site.url}${l.href}): ${l.why}`), ""];
}

function workIndexMd(): string {
  return clean(
    [
      "# Case studies",
      "",
      "Apps I've built, reviewed and led. Client and employer names stay private.",
      "",
      ...caseStudies.map((c) => `- [${c.title}](${MD(`work-${c.slug}`)}) (${c.domain}; ${c.stack.join(", ")}): ${c.summary}`),
      footer(workIndexUrl),
    ].join("\n"),
  );
}

function blogPostMd(post: BlogPost): string {
  return clean(
    [
      `# ${post.h1}`,
      "",
      `> ${post.summary}`,
      "",
      `Tags: ${post.tags.join(", ")}`,
      "",
      ...post.body.flatMap((b) => (b.type === "h2" ? [`## ${b.text}`, ""] : b.type === "list" ? [...b.items.map((i) => `- ${i}`), ""] : [b.text, ""])),
      ...relatedSection(blogPath(post.slug)),
      footer(blogUrl(post.slug)),
    ].join("\n"),
  );
}

function blogIndexMd(): string {
  return clean(
    [
      "# Blog",
      "",
      "Posts on mobile development, written from projects I've actually built.",
      "",
      ...blogPosts.map((p) => `- [${p.h1}](${MD(`blog-${p.slug}`)}) (${p.tags.join(", ")}): ${p.summary}`),
      footer(blogIndexUrl),
    ].join("\n"),
  );
}

/** Every Markdown page: name (file stem) → content. */
export function markdownPages(): Record<string, string> {
  const pages: Record<string, string> = {
    index: clean(buildLlmsTxt() + footer(`${site.url}/`)),
    [hire.slug]: hireMd(),
    experience: experienceMd(),
    work: workIndexMd(),
    blog: blogIndexMd(),
  };
  for (const t of topics) pages[t.slug] = topicMd(t);
  for (const c of caseStudies) pages[`work-${c.slug}`] = caseMd(c);
  for (const p of blogPosts) pages[`blog-${p.slug}`] = blogPostMd(p);
  return pages;
}

/** /sitemap.md: a human- and LLM-readable map of every Markdown page. */
export function buildSitemapMd(): string {
  const p = markdownPages();
  const title = (name: string) => p[name].split("\n", 1)[0].replace(/^#\s*/, "");
  return clean(
    [
      `# ${profile.name}: site map (Markdown)`,
      "",
      `Every page on ${site.url} is also available as Markdown. Start with the hire page if you want to hire a developer.`,
      "",
      "## Start here",
      "",
      `- [${title(hire.slug)}](${MD(hire.slug)})`,
      `- [About ${profile.name}](${MD("index")})`,
      `- [Experience](${MD("experience")})`,
      "",
      "## Expertise",
      "",
      ...topics.map((t) => `- [${t.h1}](${MD(t.slug)})`),
      "",
      "## Case studies",
      "",
      `- [All case studies](${MD("work")})`,
      ...caseStudies.map((c) => `- [${c.title}](${MD(`work-${c.slug}`)})`),
      "",
      "## Blog",
      "",
      `- [All blog posts](${MD("blog")})`,
      ...blogPosts.map((p) => `- [${p.h1}](${MD(`blog-${p.slug}`)})`),
      "",
      `XML sitemap: ${site.url}/sitemap.xml. Full text in one file: ${site.url}/llms-full.txt`,
    ].join("\n"),
  );
}
