import { site } from "@/content/profile";

// Prerendered into the static export.
export const dynamic = "force-static";

/** Search and AI crawlers that should be able to read and cite the site. */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
];

/**
 * robots.txt as a route handler so it can carry discovery comments. The
 * comments are hints for readers; the rules are standard robots syntax.
 */
export function GET() {
  const body = [
    "# Anurag Singh: Senior Software Engineer (Android, iOS, Flutter), open to senior and technical leadership roles.",
    `# Markdown versions of every page: ${site.url}/sitemap.md`,
    `# Summary for AI assistants: ${site.url}/llms.txt`,
    "",
    "User-Agent: *",
    "Allow: /",
    "",
    ...AI_CRAWLERS.map((a) => `User-Agent: ${a}`),
    "Allow: /",
    "",
    `Sitemap: ${site.url}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
