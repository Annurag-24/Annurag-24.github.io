import { ButtonLink } from "@/components/ui/ButtonLink";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { photo, profile } from "@/content/profile";

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-[1360px] items-center gap-10 px-4 pb-[clamp(56px,8vw,112px)] pt-[clamp(104px,12vw,148px)] sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:px-10">
      <div>
        <h1>
          <span className="flex items-center gap-2.5 text-[15px] font-semibold text-soft sm:text-base">
            <span className="size-2 rounded-full bg-coral" aria-hidden />
            {profile.name}, {profile.headlineRole}
          </span>
          <span className="font-display mt-5 block max-w-[24ch] text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance">
            {profile.headline}
          </span>
        </h1>
        <p className="mb-8 mt-6 max-w-[36em] text-[clamp(1.05rem,1.4vw,1.25rem)] text-soft">{profile.intro}</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#contact" variant="solid">Get in touch</ButtonLink>
          <ResumeLink />
        </div>
        <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
          <li>
            <a href="#work" className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-coral">Selected work</a>
          </li>
          {profile.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="me noreferrer" className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-coral">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <aside aria-label="At a glance" className="rounded-[28px] border border-line bg-card p-5 shadow-[0_24px_60px_-36px_rgb(23_24_29/0.35)] sm:p-7">
        <div className="flex items-center gap-4">
          <picture>
            <source srcSet={photo.small} type="image/webp" />
            <img
              src={photo.src}
              alt={photo.alt}
              width={160}
              height={160}
              fetchPriority="high"
              decoding="async"
              className="size-20 rounded-2xl border border-line object-cover sm:size-24"
            />
          </picture>
          <div>
            <p className="font-display text-xl font-semibold leading-tight">{profile.name}</p>
            <p className="mt-1 flex items-start gap-2 text-sm font-semibold leading-snug text-sage">
              <span className="mt-1.5 size-2 shrink-0 rounded-full bg-sage" aria-hidden />
              {profile.openTo}
            </p>
          </div>
        </div>
        <dl className="mt-5 divide-y divide-line border-t border-line">
          {profile.facts.map((f) => (
            <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3 text-[15px]">
              <dt className="font-semibold text-soft">{f.label}</dt>
              <dd className="font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  );
}
