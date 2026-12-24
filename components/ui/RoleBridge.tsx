import Link from "next/link";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { profile } from "@/content/profile";
import { cn } from "@/lib/cn";

/** Sends visitors who arrive on a project page looking for a hire to the primary journey. */
export function RoleBridge({ className }: { className?: string }) {
  return (
    <aside aria-label="Hiring for a full-time role" className={cn("flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-line bg-ink-2 px-5 py-4 sm:px-6", className)}>
      <p className="max-w-[46ch] text-[15px] text-soft">
        <strong className="font-semibold text-cream">Hiring for a full-time role?</strong> I&apos;m a Senior Software Engineer (Module Lead). {profile.openTo}.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <ResumeLink />
        <Link href="/#contact" className="font-semibold text-cream underline decoration-coral decoration-2 underline-offset-4 hover:text-coral">
          Contact me
        </Link>
      </div>
    </aside>
  );
}
