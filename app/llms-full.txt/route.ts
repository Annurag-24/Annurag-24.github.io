import { buildLlmsFullTxt } from "@/lib/llms";

// Prerendered into the static export.
export const dynamic = "force-static";

/** Serves /llms-full.txt, prerendered at build time. */
export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
