import Link from "next/link";
import { topics } from "@/content/topics";
import { topicPath } from "@/lib/routes";
import { profile } from "@/content/profile";
import { Crab } from "@/components/mascot/Crab";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line pt-9 text-soft">
      <Container className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <Link href="/" className="font-display flex items-center gap-2.5 text-xl font-bold text-cream">
          <Crab className="w-10" still />
          <span>
            {profile.name}
            <span className="text-coral">.</span>
          </span>
        </Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-1">
          <Link href="/hire-flutter-react-native-developer/" className="hover:text-cream">Hire me</Link>
          <Link href="/work/" className="hover:text-cream">Work</Link>
          {topics.map((t) => (
            <Link key={t.slug} href={topicPath(t.slug)} className="hover:text-cream">
              {t.slug === "flutter-developer" ? "Flutter" : t.slug === "react-native-developer" ? "React Native" : "Full-stack"}
            </Link>
          ))}
          <Link href="/#skills" className="hover:text-cream">Skills</Link>
          <Link href="/#experience" className="hover:text-cream">Experience</Link>
          <Link href="/#about" className="hover:text-cream">About</Link>
          <a href="/llms.txt" className="hover:text-cream">llms.txt</a>
          {profile.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="me noreferrer" className="hover:text-cream">
              {l.label}
            </a>
          ))}
        </nav>
        <span>© 2026 {profile.name}, Mumbai</span>
      </Container>
      <p
        aria-hidden
        className="font-display select-none whitespace-nowrap pt-8 text-center text-[clamp(64px,16vw,240px)] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(244_239_230/0.14)]"
      >
        {profile.name}
      </p>
    </footer>
  );
}
