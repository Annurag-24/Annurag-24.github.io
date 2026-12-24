import Link from "next/link";
import { topics } from "@/content/topics";
import { topicPath } from "@/lib/routes";
import { profile } from "@/content/profile";
import { Crab } from "@/components/mascot/Crab";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-line py-10 text-soft">
      <Container className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <Link href="/" className="font-display flex items-center gap-2.5 text-xl font-bold text-cream">
          <Crab className="w-9" still />
          <span>
            {profile.name}
            <span className="text-coral">.</span>
          </span>
        </Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-1">
          <Link href="/experience/" className="hover:text-cream">Experience</Link>
          <Link href="/work/" className="hover:text-cream">Work</Link>
          <Link href="/blog/" className="hover:text-cream">Blog</Link>
          <Link href="/work-with-me/" className="hover:text-cream">Hire me</Link>
          {topics.map((t) => (
            <Link key={t.slug} href={topicPath(t.slug)} className="hover:text-cream">
              {t.label}
            </Link>
          ))}
          {profile.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="me noreferrer" className="hover:text-cream">
              {l.label}
            </a>
          ))}
        </nav>
        <span>© 2026 {profile.name}, Mumbai</span>
      </Container>
    </footer>
  );
}
