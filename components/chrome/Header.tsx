"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Crab } from "@/components/mascot/Crab";
import { Container } from "@/components/ui/Container";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { cn } from "@/lib/cn";

export const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#launches", label: "Launches" },
  { href: "/#skills", label: "Skills" },
  { href: "/#lead", label: "How I lead" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
] as const;

export function Header() {
  const { scrollY, scrollYProgress } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 30);
    setHidden(y > prev && y > 500);
  });

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-coral shadow-[0_0_12px_var(--color-coral)]"
        style={{ scaleX: scrollYProgress }}
      />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[background,border-color,transform] duration-500",
          solid && "border-line bg-ink/80 backdrop-blur-md",
          hidden && "-translate-y-full",
        )}
      >
        <Container className="flex min-h-[72px] items-center gap-6">
          <Link href="/" className="font-display flex items-center gap-2.5 whitespace-nowrap text-xl font-bold tracking-tight">
            <Crab className="w-11" still />
            <span>
              Anurag Singh<span className="text-coral">.</span>
            </span>
          </Link>
          <nav aria-label="Sections" className="ml-auto hidden gap-1 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2.5 text-soft transition-colors hover:bg-cream/5 hover:text-cream"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <MagneticLink href="/hire-flutter-react-native-developer/" variant="solid" className="ml-auto min-h-11 whitespace-nowrap px-5 lg:ml-0">
            Hire me
          </MagneticLink>
        </Container>
      </header>
    </>
  );
}
