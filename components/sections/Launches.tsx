import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { launches } from "@/content/launches";

/**
 * Independent launches as a fixed three-column grid (name, summary, links),
 * so every row lines up on the same columns whatever its content.
 */
export function Launches() {
  return (
    <section id="launches" aria-labelledby="launches-title" className="border-y border-line bg-ink-2 py-[clamp(72px,9vw,128px)]">
      <Container>
        <SectionHeader
          id="launches-title"
          eyebrow="Independent client launches"
          title="Shipped alongside the day job."
          intro="Independent builds for real businesses, from storefront to Play Store listing."
        />
        <ul className="border-t border-line">
          {launches.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 0.05}>
              <div className="group relative isolate grid items-center gap-x-10 gap-y-3 overflow-hidden border-b border-line px-1 py-7 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)_auto] md:px-6">
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-coral transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-y-100"
                />
                <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.3rem)] font-semibold leading-none tracking-[-0.04em] transition-colors group-hover:text-ink">
                  {item.name}
                </h3>
                <p className="max-w-[46ch] text-soft transition-colors group-hover:text-ink">{item.summary}</p>
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {item.links.length > 0 ? (
                    item.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="whitespace-nowrap rounded-full border-[1.5px] border-current px-4 py-2 text-[15px] font-semibold text-coral transition-colors group-hover:text-ink hover:!bg-ink hover:!text-coral"
                      >
                        {l.label}
                      </a>
                    ))
                  ) : (
                    <span className="py-2 text-[15px] font-medium text-soft transition-colors group-hover:text-ink">{item.status}</span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
