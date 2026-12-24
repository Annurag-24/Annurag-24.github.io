import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/chrome/Footer";
import { Header } from "@/components/chrome/Header";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { RelatedReading } from "@/components/ui/RelatedReading";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { education, roles, sideRoles } from "@/content/experience";
import { profile, site } from "@/content/profile";
import { formatDate } from "@/lib/format";
import { whatsappUrl } from "@/lib/contact";
import { ogImage } from "@/lib/og";
import { EXPERIENCE_PATH } from "@/lib/routes";
import { buildExperienceSchema, serializeJsonLd } from "@/lib/schema";

const TITLE = "Experience: Mobile Engineer to Module Lead";
const DESCRIPTION =
  "From mobile intern to Senior Software Engineer (Module Lead): Anurag Singh's roles, native Android, iOS and Flutter delivery, and a 13-person team.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: EXPERIENCE_PATH, types: { "text/markdown": "/md/experience.md" } },
  openGraph: {
    type: "website",
    url: EXPERIENCE_PATH,
    siteName: site.name,
    locale: site.locale,
    title: `${TITLE} | ${profile.name}`,
    description: DESCRIPTION,
    images: [ogImage("experience", "Experience of Anurag Singh")],
  },
  twitter: { card: "summary_large_image", title: `${TITLE} | ${profile.name}`, description: DESCRIPTION, images: ["/og/experience.jpg"] },
};

const glance = [
  { label: "Current role", value: `${roles[0].title}, ${roles[0].company}` },
  { label: "Experience", value: "Close to three years, intern to Module Lead" },
  { label: "Team led", value: "13 people: 4 mobile, 4 web, 3 QA, 2 UI/UX" },
  { label: "Strongest", value: "Flutter, with hands-on native Android (Kotlin) and iOS (Swift)" },
  { label: "Also", value: "React and TypeScript on the web; working knowledge of React Native" },
  { label: "Based in", value: profile.location },
] as const;

export default function ExperiencePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildExperienceSchema()) }} />
      <Header />
      <main id="main" className="pt-28 pb-10">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-soft">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-cream">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-cream">Experience</li>
            </ol>
          </nav>
          <header className="max-w-[62ch]">
            <h1 className="font-display text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              Experience
            </h1>
            <p className="mt-6 text-[clamp(1.1rem,1.5vw,1.3rem)] leading-relaxed text-soft">
              I&apos;m {profile.name}, a Senior Software Engineer (Module Lead) in Mumbai. I started as a mobile intern in November 2023 and now
              coordinate delivery for a 13-person team, while still reviewing and writing native Android, native iOS and Flutter code. Employer
              names appear on this page and the resume only; client names stay private.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ResumeLink variant="solid" />
              <ButtonLink href={`mailto:${profile.email}`} variant="outline">Email me</ButtonLink>
              <ButtonLink href={whatsappUrl()} variant="outline">WhatsApp {profile.whatsapp.display}</ButtonLink>
            </div>
          </header>

          <section aria-labelledby="glance" className="mt-16">
            <h2 id="glance" className="font-display text-3xl font-semibold tracking-tight">At a glance</h2>
            <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {glance.map((g) => (
                <div key={g.label} className="border-t border-line pt-4">
                  <dt className="text-sm font-semibold uppercase tracking-wide text-soft">{g.label}</dt>
                  <dd className="mt-1.5 text-lg">{g.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="roles" className="mt-20">
            <h2 id="roles" className="font-display text-3xl font-semibold tracking-tight">Roles</h2>
            <ol className="mt-6">
              {roles.map((role) => (
                <li key={role.id} className="grid gap-x-10 gap-y-4 border-t border-line py-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
                  <div>
                    <time className="font-semibold tabular-nums text-soft">{role.period}</time>
                    <p className="mt-1 text-soft">{role.company}, {role.location}</p>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{role.title}</h3>
                    <ul className="mt-4 list-disc space-y-2 pl-[18px] text-soft marker:text-coral">
                      {role.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <ul aria-label="Skills used in this role" className="mt-5 flex flex-wrap gap-2">
                      {role.skills.map((s) => (
                        <li key={s}>
                          <Chip>{s}</Chip>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="alongside" className="mt-16 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 id="alongside" className="font-display text-3xl font-semibold tracking-tight">Alongside employment</h2>
              <ul className="mt-6">
                {sideRoles.map((r) => (
                  <li key={r.title} className="border-t border-line py-4">
                    <b className="font-semibold">{r.title}</b>
                    <span className="mt-1 block text-soft">{r.org}. {r.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight">Education</h2>
              <p className="mt-6 border-t border-line pt-4">
                <b className="font-semibold">{education.degree}</b>
                <span className="mt-1 block text-soft">
                  {education.school}, {education.period}. CGPA {education.cgpa} out of 10.
                </span>
              </p>
            </div>
          </section>

          <section aria-labelledby="direction" className="mt-16 max-w-[62ch]">
            <h2 id="direction" className="font-display text-3xl font-semibold tracking-tight">What I am looking for</h2>
            <p className="mt-4 text-soft">
              {profile.openTo}. {profile.relocation} {profile.relocationPreference}
            </p>
          </section>

          <RelatedReading path={EXPERIENCE_PATH} className="mt-16 max-w-[820px]" />
          <p className="mt-10 border-t border-line pt-6 text-sm text-soft">Last updated {formatDate(site.lastUpdated)}.</p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
