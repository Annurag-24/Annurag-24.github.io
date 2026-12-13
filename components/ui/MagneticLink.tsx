"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

type MagneticLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  className?: string;
};

const VARIANTS = {
  solid: "bg-coral text-ink border-coral shadow-[0_10px_40px_-10px_rgb(255_106_77/0.7)] hover:bg-cream hover:border-cream",
  outline: "border-cream/35 text-cream hover:border-cream",
  light: "bg-cream text-ink border-cream hover:bg-coral hover:border-coral",
} as const;

/** A pill link that leans toward the pointer on hover. */
export function MagneticLink({ href, children, variant = "outline", className }: MagneticLinkProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };

  const external = href.startsWith("http");
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-full border-[1.5px] px-6 text-base font-semibold transition-colors duration-300",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </motion.a>
  );
}
