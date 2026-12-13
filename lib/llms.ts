import { education, roles, sideRoles } from "@/content/experience";
import { faqs } from "@/content/faq";
import { launches } from "@/content/launches";
import { profile, site } from "@/content/profile";
import { processSteps, skillGroups } from "@/content/skills";
import { caseStudies } from "@/content/work";
import { workUrl } from "@/lib/routes";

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
    `- Email: ${profile.email}`,
    `- Location: ${profile.location} (${profile.workMode.toLowerCase()})`,
    `- Also known as: ${profile.alternateName}`,
    `- Last updated: ${site.lastUpdated}`,
    "",
    "## Selected work",
    "",
    ...caseStudies.map((c) => `- [${c.title}](${workUrl(c.slug)}) (${c.domain}): ${c.summary} Role: ${c.role} Stack: ${c.stack.join(", ")}.${c.repository ? ` Source: ${c.repository.url}` : ""}`),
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
    "## How he leads delivery",
    "",
    ...processSteps.map((p, i) => `${i + 1}. **${p.title}**: ${p.detail}`),
    "",
    "## Frequently asked questions",
    "",
    ...faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
  ];
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}
