import { statSync } from "node:fs";
import { join } from "node:path";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { resume } from "@/content/resume";

/** Size in KB of the PDF in public/, or null when it is missing so the page never links to a dead file. */
function resumeSizeKb(): number | null {
  try {
    return Math.round(statSync(join(process.cwd(), "public", resume.filename)).size / 1024);
  } catch {
    return null;
  }
}

export function ResumeLink({ variant = "outline", className }: { variant?: "solid" | "outline" | "light"; className?: string }) {
  const kb = resumeSizeKb();
  if (kb === null) return null;
  return (
    <ButtonLink href={resume.href} download={resume.filename} variant={variant} className={className}>
      {resume.label}
      <span className="ml-2 text-sm font-normal">PDF, {kb} KB</span>
    </ButtonLink>
  );
}
