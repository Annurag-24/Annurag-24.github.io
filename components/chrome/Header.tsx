import Link from "next/link";
import { Crab } from "@/components/mascot/Crab";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { MobileNav } from "./MobileNav";
import { NAV } from "./nav";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-md">
      <Container className="flex min-h-[68px] items-center gap-4 sm:gap-6">
        <Link href="/" className="font-display flex items-center gap-2.5 whitespace-nowrap text-lg font-bold tracking-tight sm:text-xl">
          <Crab className="w-9 sm:w-10" still />
          <span>
            Anurag Singh<span className="text-coral">.</span>
          </span>
        </Link>
        <nav aria-label="Sections" className="ml-auto hidden gap-1 lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-3.5 py-2.5 text-soft transition-colors hover:bg-cream/5 hover:text-cream">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <MobileNav />
          <div className="hidden sm:block">
            <ButtonLink href="/#contact" variant="solid" className="min-h-11 whitespace-nowrap px-5">
              Contact
            </ButtonLink>
          </div>
        </div>
      </Container>
    </header>
  );
}
