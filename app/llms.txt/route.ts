import { buildLlmsTxt } from "@/lib/llms";

/** Serves /llms.txt, prerendered at build time. */
export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
