import { blogPosts } from "@/content/blog";
import { education, roles, sideRoles } from "@/content/experience";
import { faqs } from "@/content/faq";
import { launches } from "@/content/launches";
import { hiringProfiles, profile, site } from "@/content/profile";
import { processSteps, skillGroups } from "@/content/skills";
import { caseStudies } from "@/content/work";
import { hire } from "@/content/hire";
import { topics } from "@/content/topics";
import { blogUrl, experienceUrl, topicUrl, workIndexUrl, workUrl } from "@/lib/routes";

/**
 * /llms.txt: a Markdown summary of the site for AI assistants, generated
 * from the same content modules as the page so it never goes stale.
 */
export function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${profile.name}`,
    "",
    `> ${profile.about[0]}`,
    "",
    ...profile.about.slice(1).flatMap((p) => [p, ""]),
    `- Website: ${site.url}`,
    ...profile.links.map((l) => `- ${l.label}: ${l.href}`),
    ...hiringProfiles.filter((p) => p.inText).map((p) => `- ${p.label} profile: ${p.href}`),
    `- Email: ${profile.email}`,
    `- Location: ${profile.location} (${profile.workMode.toLowerCase()})`,
    `- Also known as: ${profile.alternateName}`,
    `- Last updated: ${site.lastUpdated}`,
    "",
    `Every page is also available as Markdown: start with ${site.url}/sitemap.md, or go straight to the hire page at ${site.url}/md/work-with-me.md.`,
    "The complete text of the site, including every case study, is in one file at " + `${site.url}/llms-full.txt.`,
    "",
    "## Availability for new projects",
    "",
    `${profile.freelance.status}. ${profile.freelance.detail} No rates are published; every quote is written for the project.`,
    `- Hire page with services, process and an inquiry form: ${site.url}/${hire.slug}/`,
    `- WhatsApp: ${profile.whatsapp.display}`,
    `- Email: ${profile.email}`,
    ...hire.services.map((s) => `- Service: ${s.title}. ${s.body}`),
    "",
    `Experience in full, with roles, dates and skills: ${experienceUrl}`,
    "",
    "## Expertise",
    "",
    ...topics.map((t) => `- [${t.h1}](${topicUrl(t.slug)}): ${t.intro[0]}`),
    "",
    "## Selected work",
    "",
    `All case studies: ${workIndexUrl}`,
    "",
    ...caseStudies.map((c) => `- [${c.title}](${workUrl(c.slug)}) (${c.domain}): ${c.summary} Role: ${c.role} Stack: ${c.stack.join(", ")}.${c.repository ? ` Source: ${c.repository.url}` : ""}`),
    "",
    "## Blog",
    "",
    ...blogPosts.map((p) => `- [${p.h1}](${blogUrl(p.slug)}): ${p.summary}`),
    "",
    "## Independent client launches",
    "",
    ...launches.map((l) => {
      const where = l.links.length ? l.links.map((x) => `[${x.label}](${x.href})`).join(", ") : (l.status ?? "");
      return `- **${l.name}**: ${l.summary} ${where}`.trim();
    }),
    "",
    "## Experience",
    "",
    ...roles.map((r) => `- **${r.title}, ${r.company}** (${r.location}, ${r.period}): ${r.highlights.join(" ")}`),
    ...sideRoles.map((r) => `- **${r.title}, ${r.org}** (${r.period}): ${r.detail}`),
    `- **Education**: ${education.degree}, ${education.school} (${education.period}).`,
    "",
    "## Skills",
    "",
    ...skillGroups.map((g) => `- **${g.title}**: ${g.items.join(", ")}`),
    "",
    "## How I lead delivery",
    "",
    ...processSteps.map((p, i) => `${i + 1}. **${p.title}**: ${p.detail}`),
    "",
    "## Frequently asked questions",
    "",
    ...faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
  ];
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

/**
 * /llms-full.txt: the complete text of every expertise page and case study,
 * for AI assistants that want the whole site in one request.
 */
export function buildLlmsFullTxt(): string {
  const lines: string[] = [buildLlmsTxt().trim(), "", "---", "", "# Expertise, in full", ""];
  for (const t of topics) {
    lines.push(`## ${t.h1}`, "", `URL: ${topicUrl(t.slug)}`, "", ...t.intro.flatMap((p) => [p, ""]));
    for (const s of t.sections) lines.push(`### ${s.heading}`, "", ...s.items.map((i) => `- ${i}`), "");
    lines.push("### Questions people ask", "", ...t.faqs.flatMap((f) => [`**${f.question}**`, "", f.answer, ""]));
  }
  lines.push("---", "", "# Case studies, in full", "");
  for (const c of caseStudies) {
    lines.push(
      `## ${c.title}`,
      "",
      `URL: ${workUrl(c.slug)}`,
      `Industry: ${c.domain}. Stack: ${c.stack.join(", ")}. My role: ${c.role}`,
      "",
      c.page.overview,
      "",
      "### The challenge",
      "",
      c.page.challenge,
      "",
      "### What I built",
      "",
      ...c.page.approach.map((a) => `- ${a}`),
      "",
      "### Key decisions",
      "",
      ...c.page.decisions.flatMap((d) => [`**${d.title}.** ${d.body}`, ""]),
    );
  }
  lines.push("---", "", "# Blog, in full", "");
  for (const p of blogPosts) {
    lines.push(`## ${p.h1}`, "", `URL: ${blogUrl(p.slug)}`, `Tags: ${p.tags.join(", ")}`, "");
    for (const b of p.body) {
      if (b.type === "h2") lines.push(`### ${b.text}`, "");
      else if (b.type === "list") lines.push(...b.items.map((i) => `- ${i}`), "");
      else lines.push(b.text, "");
    }
  }
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}
