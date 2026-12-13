import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("rounded-full border border-line px-3 py-1 text-sm font-semibold text-cream", className)}>
      {children}
    </span>
  );
}
