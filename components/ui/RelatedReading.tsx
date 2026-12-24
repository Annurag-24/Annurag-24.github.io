import Link from "next/link";
import { relatedLinks } from "@/lib/related";

export function RelatedReading({ path, className }: { path: string; className?: string }) {
  const links = relatedLinks(path);
  if (!links.length) return null;
  return (
    <section aria-labelledby="related-reading" className={className}>
      <h2 id="related-reading" className="font-display text-2xl font-semibold tracking-tight">Related reading</h2>
      <ul className="mt-5 grid gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="font-semibold text-cream underline decoration-coral underline-offset-4 hover:text-coral">
              {l.label}
            </Link>
            <span className="text-soft">: {l.why}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
