import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { NAV } from "@/components/chrome/nav";
import { profile, site } from "@/content/profile";
import { loadForbidden } from "./helpers/forbidden";

const FORBIDDEN = loadForbidden();

const ROOT = join(__dirname, "..");

function sourceFiles(dir: string, ext: RegExp): string[] {
  return readdirSync(join(ROOT, dir)).flatMap((name) => {
    const rel = join(dir, name);
    return statSync(join(ROOT, rel)).isDirectory() ? sourceFiles(rel, ext) : ext.test(name) ? [rel] : [];
  });
}

const read = (rel: string) => readFileSync(join(ROOT, rel), "utf8");
const tsx = [...sourceFiles("app", /\.tsx$/), ...sourceFiles("components", /\.tsx$/)];

describe("positioning", () => {
  it("leads with the senior engineering role", () => {
    expect(profile.headlineRole).toMatch(/Senior Software Engineer/);
    expect(profile.headlineRole).toMatch(/Module Lead/);
    expect(site.title).toMatch(/Senior/);
  });

  it("keeps React Native described as working knowledge on the home page copy", () => {
    expect(profile.intro).toMatch(/working knowledge of React Native/);
    const homeCopy = JSON.stringify([profile.intro, profile.about, profile.facts, profile.headline]);
    expect(homeCopy).not.toMatch(/(expert|advanced|senior|specialist)[^.]{0,20}React Native/i);
  });

  it("shows only restated facts beside the headshot", () => {
    expect(profile.facts.length).toBeGreaterThan(0);
    expect(JSON.stringify(profile.facts)).not.toMatch(/\d+(\.\d+)?\s?%|\d[\d,]*\+/);
  });
});

describe("navigation", () => {
  const sections = sourceFiles("components/sections", /\.tsx$/).map(read).join("\n");

  it("points every section link at an element that exists", () => {
    for (const item of NAV) {
      if (!item.href.startsWith("/#")) {
        expect(existsSync(join(ROOT, "app", item.href, "page.tsx")), `missing page ${item.href}`).toBe(true);
        continue;
      }
      const id = item.href.replace("/#", "");
      expect(sections, `missing #${id}`).toContain(`id="${id}"`);
    }
  });

  it("gives every page a main landmark for the skip link", () => {
    const pages = tsx.filter((f) => /(^|\/)page\.tsx$|not-found\.tsx$/.test(f));
    for (const f of pages) expect(read(f), f).toContain('<main id="main"');
    expect(read("app/layout.tsx")).toContain('href="#main"');
  });
});

describe("external links", () => {
  it("never open a new tab without rel noreferrer", () => {
    for (const f of tsx) {
      const src = read(f);
      for (const m of src.matchAll(/target=(?:"_blank"|\{[^}]*"_blank"[^}]*\})/g)) {
        const tag = src.slice(Math.max(0, m.index! - 400), m.index! + 400);
        expect(tag, f).toMatch(/noreferrer/);
      }
    }
  });
});

describe("no unsafe HTML", () => {
  it("only renders raw HTML for escaped JSON-LD", () => {
    for (const f of tsx) {
      const lines = read(f).split("\n").filter((l) => l.includes("dangerouslySetInnerHTML"));
      for (const l of lines) expect(l, f).toMatch(/serializeJsonLd\(/);
    }
  });
});

describe("resume download", () => {
  it("serves a real PDF under the professional filename", async () => {
    const { resume } = await import("@/content/resume");
    const bytes = readFileSync(join(ROOT, "public", resume.filename));
    expect(resume.filename).toBe("Anurag_Singh_Resume.pdf");
    expect(resume.href).toBe(`/${resume.filename}`);
    expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
    expect(bytes.length).toBeGreaterThan(10_000);
  });

  it("is offered from the hero, experience and contact sections without a login or form", () => {
    const home = read("app/page.tsx");
    expect(home).toMatch(/<Contact resume=\{<ResumeLink/);
    expect(home).toMatch(/<Experience resume=\{<ResumeLink/);
    expect(read("components/sections/Hero.tsx")).toContain("<ResumeLink");
  });

  it("states relocation and visa support exactly as the owner approved", () => {
    expect(profile.relocation).toBe("Open to international opportunities and relocation, subject to appropriate visa support.");
    expect(profile.relocationPreference).toMatch(/Dubai/);
  });
});

describe("case study screenshots", () => {
  it("only references real files, with alt text and a caption", async () => {
    const { caseStudies } = await import("@/content/work");
    for (const c of caseStudies) {
      for (const shot of c.screenshots ?? []) {
        expect(statSync(join(ROOT, "public", shot.src)).size, shot.src).toBeGreaterThan(0);
        expect(shot.alt.length, shot.src).toBeGreaterThan(10);
        expect(shot.caption.length, shot.src).toBeGreaterThan(5);
      }
    }
  });
});

describe("public resume source", () => {
  it("keeps Flutter primary and React Native as working knowledge in the summary", () => {
    const html = read("scripts/resume/resume.html").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    expect(html).toContain("Flutter as my primary cross-platform specialisation and working knowledge of React Native");
    expect(html).not.toMatch(/React Native (developer|specialist|expert)/i);
  });

  it("keeps the personal phone number out of the downloadable resume", () => {
    const html = read("scripts/resume/resume.html");
    expect(html).not.toMatch(/\+?91[\s-]?9004|90044/);
    expect(html).toContain(profile.email);
    expect(html).toContain("Senior Software Engineer (Module Lead)");
    expect(html).toContain(profile.relocation);
  });
});

describe("client confidentiality policy", () => {
  const CLIENT_NAMES = FORBIDDEN.clients;
  const EMPLOYERS = /Buildnetic|Rite Tech/i;
  const SIZE_CLAIMS = /\b(major|leading|national|largest|well-known)\b/i;

  it("names no client, brand or product anywhere in public content, schema, llms or Markdown", async () => {
    const { buildSchemaGraph } = await import("@/lib/schema");
    const { buildLlmsTxt, buildLlmsFullTxt } = await import("@/lib/llms");
    const { markdownPages } = await import("@/lib/markdown");
    const { caseStudies } = await import("@/content/work");
    const { launches } = await import("@/content/launches");
    const { topics } = await import("@/content/topics");
    const { roles, sideRoles } = await import("@/content/experience");
    const { blogPosts } = await import("@/content/blog");
    const { faqs } = await import("@/content/faq");
    const { hire } = await import("@/content/hire");
    const bodies = [
      JSON.stringify({ caseStudies, launches, roles, sideRoles, blogPosts, faqs, hire, profile, topics: topics.map((t) => ({ ...t, matches: undefined })) }),
      JSON.stringify(buildSchemaGraph({ part: "site" })),
      buildLlmsTxt(),
      buildLlmsFullTxt(),
      ...Object.values(markdownPages()),
      read("scripts/resume/resume.html"),
    ];
    for (const b of bodies) {
      expect(b).not.toMatch(CLIENT_NAMES);
      expect(b).not.toMatch(FORBIDDEN.identifiers);
    }
  });

  it("keeps employer names out of case studies, launches, topics and blog posts", async () => {
    const { caseStudies } = await import("@/content/work");
    const { launches } = await import("@/content/launches");
    const { topics } = await import("@/content/topics");
    const { blogPosts } = await import("@/content/blog");
    const text = JSON.stringify({ caseStudies, launches, blogPosts, topics: topics.map((t) => ({ ...t, matches: undefined })) });
    expect(text).not.toMatch(EMPLOYERS);
  });

  it("makes no client-size or prestige claims", async () => {
    const { caseStudies } = await import("@/content/work");
    const { launches } = await import("@/content/launches");
    expect(JSON.stringify({ caseStudies, launches })).not.toMatch(SIZE_CLAIMS);
  });

  it("links no client store listing or website from a launch", async () => {
    const { launches } = await import("@/content/launches");
    for (const l of launches) expect(l.links, l.id).toHaveLength(0);
  });
});

describe("legacy case-study redirects", () => {
  it("are static pages that redirect to a live case study and name nothing in their content", async () => {
    const { caseStudies } = await import("@/content/work");
    const live = caseStudies.map((c) => c.slug);
    const legacy = readdirSync(join(ROOT, "public", "work"));
    expect(legacy.length).toBeGreaterThanOrEqual(3);
    for (const slug of legacy) {
      const html = read(`public/work/${slug}/index.html`);
      const target = /http-equiv="refresh" content="0; url=\/work\/([^/"]+)\//.exec(html)?.[1];
      expect(live, slug).toContain(target);
      expect(html, slug).toContain(`rel="canonical" href="${site.url}/work/${target}/"`);
      expect(html, slug).not.toMatch(FORBIDDEN.any);
      expect(live).not.toContain(slug);
    }
  });

  it("keeps operational and geographic identifiers out of case studies and topic pages", async () => {
    const { caseStudies } = await import("@/content/work");
    const { topics } = await import("@/content/topics");
    expect(JSON.stringify({ caseStudies, topics: topics.map((t) => ({ ...t, matches: undefined })) })).not.toMatch(FORBIDDEN.any);
  });
});

describe("cross links and experience page", () => {
  it("links every pair both ways, to pages that exist, with a label", async () => {
    const { crossLinkPairs, crossLinksFor } = await import("@/content/crosslinks");
    const { pageLabel } = await import("@/lib/related");
    const { sitemap } = await import("@/app/sitemap").then((m) => ({ sitemap: m.default }));
    const urls = new Set(sitemap().map((e) => e.url.replace(site.url, "")));
    for (const p of crossLinkPairs) {
      for (const href of [p.a, p.b]) {
        expect(urls.has(href), `${href} is not an indexable page`).toBe(true);
        expect(pageLabel(href), `${href} has no label`).toBeTruthy();
      }
      expect(crossLinksFor(p.a).some((l) => l.href === p.b)).toBe(true);
      expect(crossLinksFor(p.b).some((l) => l.href === p.a)).toBe(true);
      expect(p.a).not.toBe(p.b);
    }
  });

  it("keeps experience roles aligned with the resume text and the confidentiality policy", async () => {
    const { roles } = await import("@/content/experience");
    const resume = read("scripts/resume/resume.html");
    for (const r of roles) {
      expect(resume, r.title).toContain(r.title.replace(" and ", " &amp; "));
      expect(r.start).toMatch(/^\d{4}-\d{2}$/);
    }
    expect(roles.filter((r) => r.current)).toHaveLength(1);
    expect(read("app/experience/page.tsx")).not.toMatch(FORBIDDEN.any);
  });

  it("never calls the owner a tech lead or a React Native specialist", () => {
    const copy = [...tsx.filter((f) => !f.includes("tests")), "content/profile.ts", "content/topics.ts", "content/blog.ts", "content/faq.ts", "content/hire.ts"].map(read).join("\n").replace(/^\s*question:.*$/gm, "");
    expect(copy).not.toMatch(/Mobile Tech Lead|Tech Lead\b/);
    expect(copy).not.toMatch(/React Native (developer|specialist|expert)/i);
  });
});

describe("public phone number", () => {
  it("uses one owner-approved number everywhere, from one source", async () => {
    const { profile: prof } = await import("@/content/profile");
    const { whatsappUrl } = await import("@/lib/contact");
    const { buildSchemaGraph } = await import("@/lib/schema");
    const { buildLlmsTxt } = await import("@/lib/llms");
    expect(prof.whatsapp.number).toBe("919004498999");
    expect(prof.whatsapp.display).toBe("+91 90044 98999");
    expect(whatsappUrl()).toContain("wa.me/919004498999");
    expect(JSON.stringify(buildSchemaGraph({ part: "site" }))).toContain('"telephone":"+919004498999"');
    expect(buildLlmsTxt()).toContain(prof.whatsapp.display);
    const faq = (await import("@/content/faq")).faqs.map((f) => f.answer).join(" ");
    expect(faq).toContain(prof.whatsapp.display);
    const copy = [...tsx, "content/faq.ts", "content/hire.ts", "content/topics.ts", "lib/llms.ts", "lib/markdown.ts"].map(read).join("\n");
    const others = [...copy.matchAll(/(?:\+91[ -]?|wa\.me\/)\d[\d -]{8,}/g)].map((m) => m[0].replace(/\D/g, "")).filter((d) => !d.endsWith("9004498999"));
    expect(others).toEqual([]);
  });
});
