import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  className?: string;
  download?: string;
};

const VARIANTS = {
  solid: "bg-coral text-ink border-coral hover:bg-cream hover:border-cream",
  outline: "border-cream/30 text-cream hover:border-cream hover:bg-cream/5",
  light: "bg-cream text-ink border-cream hover:bg-coral hover:border-coral",
} as const;

export function ButtonLink({ href, children, variant = "outline", className, download }: ButtonLinkProps) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      download={download}
      type={download ? "application/pdf" : undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-full border-[1.5px] px-6 text-base font-semibold transition-colors duration-200",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
