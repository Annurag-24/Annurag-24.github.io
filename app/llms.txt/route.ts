import { buildLlmsTxt } from "@/lib/llms";

// Prerendered into the static export.
export const dynamic = "force-static";

/** Serves /llms.txt, prerendered at build time. */
export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
