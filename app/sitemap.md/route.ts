import { buildSitemapMd } from "@/lib/markdown";

// Prerendered into the static export.
export const dynamic = "force-static";

/** Serves /sitemap.md, the Markdown map of every page. */
export function GET() {
  return new Response(buildSitemapMd(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
