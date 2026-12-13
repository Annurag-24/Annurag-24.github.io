import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillGroups } from "@/content/skills";
import styles from "./skills.module.css";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-[clamp(72px,9vw,128px)]">
      <Container>
        <SectionHeader
          id="skills-title"
          eyebrow="Skills"
          title="Left claw, right claw, and the shell."
          intro="Hands-on across the stack, with the delivery habits that keep a 13-person team shipping."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.id} delay={i * 0.12} className={styles.border} >
              <div className="flex h-full flex-col gap-3.5 rounded-[26px] bg-card p-7 sm:p-8">
                <h3 className="font-display text-3xl font-semibold tracking-tight">{group.title}</h3>
                <p className="text-base text-soft">{group.summary}</p>
                <ul className="mt-1.5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-cream/5 px-3.5 py-1.5 text-[15px] font-semibold transition hover:-translate-y-0.5 hover:bg-coral hover:text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
