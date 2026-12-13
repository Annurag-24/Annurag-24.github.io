import { CaseCard } from "@/components/work/CaseCard";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Link from "next/link";
import { homeCaseStudies } from "@/content/work";
import { WORK_INDEX_PATH } from "@/lib/routes";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-[clamp(72px,9vw,128px)]">
      <Container>
        <SectionHeader
          id="work-title"
          eyebrow="Selected work"
          title="Apps that move money, data and stock."
          intro="Products I've architected, built and led. Client and employer names stay private."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {homeCaseStudies.map((study, i) => (
            <CaseCard key={study.id} study={study} delay={i % 2 ? 0.1 : 0} />
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-soft">The animated screens are illustrations, not product screenshots.</p>
          <Link
            href={WORK_INDEX_PATH}
            className="inline-flex min-h-12 items-center rounded-full border border-line px-6 font-semibold text-cream transition-colors hover:border-coral hover:text-coral"
          >
            See all case studies
          </Link>
        </div>
      </Container>
    </section>
  );
}
