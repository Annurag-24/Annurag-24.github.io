import { CaseCard } from "@/components/work/CaseCard";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { caseStudies } from "@/content/work";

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
          {caseStudies.map((study, i) => (
            <CaseCard key={study.id} study={study} delay={i % 2 ? 0.1 : 0} />
          ))}
        </div>
        <p className="mt-5 text-sm text-soft">The animated screens are illustrations, not product screenshots.</p>
      </Container>
    </section>
  );
}
