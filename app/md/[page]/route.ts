import { markdownPages } from "@/lib/markdown";

// Prerendered into the static export as /md/<name>.md.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(markdownPages()).map((name) => ({ page: `${name}.md` }));
}

/** Serves the Markdown twin of one page. */
export async function GET(_req: Request, { params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const body = markdownPages()[page.replace(/\.md$/, "")];
  if (!body) return new Response("Not found", { status: 404 });
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
