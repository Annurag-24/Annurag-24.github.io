import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
};

export function SectionHeader({ eyebrow, title, intro, id }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 md:mb-14">
      <Reveal className="max-w-3xl">
        <Tag>{eyebrow}</Tag>
        <h2 id={id} className="font-display mt-4 text-[clamp(2.25rem,4.6vw,4rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1} className="max-w-md text-soft">
          {intro}
        </Reveal>
      )}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-soft">
      <span className="size-2 animate-ping-soft rounded-full bg-coral" aria-hidden />
      {children}
    </span>
  );
}
