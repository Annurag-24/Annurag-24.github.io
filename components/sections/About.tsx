import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { faqs } from "@/content/faq";
import { photo, profile, site } from "@/content/profile";
import { formatDate } from "@/lib/format";

const updated = formatDate(site.lastUpdated);

/**
 * A plain-language profile and answer-first FAQ. These are the passages
 * search engines and AI assistants extract, so they stay self-contained.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-line bg-ink-2 py-[clamp(72px,9vw,128px)]">
      <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeader id="about-title" eyebrow="About" title={`About ${profile.name}`} />
          <figure className="mb-8 flex items-center gap-5">
            <picture>
              <source srcSet={photo.small} type="image/webp" />
              <img
                src={photo.src}
                alt={photo.alt}
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
                className="size-28 rounded-[28px] border border-line object-cover sm:size-36"
              />
            </picture>
            <figcaption className="text-sm leading-relaxed text-soft">
              <span className="block font-display text-lg font-semibold text-cream">{profile.name}</span>
              {profile.role}, {profile.employer.name}
              <span className="block">{profile.location}</span>
            </figcaption>
          </figure>
          <Reveal className="space-y-5 text-[clamp(1.05rem,1.3vw,1.2rem)] leading-relaxed text-soft">
            {profile.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="pt-2 text-sm">
              Last updated <time dateTime={site.lastUpdated}>{updated}</time>
            </p>
          </Reveal>
        </div>
        <div>
          <h3 className="font-display mb-5 text-2xl font-semibold md:mt-[4.5rem]">Frequently asked</h3>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.question} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3 text-lg font-semibold">
                  <h4 className="font-display text-lg font-semibold">{f.question}</h4>
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-coral transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-5 pr-12 text-soft">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
