import { describe, expect, it } from "vitest";
import { blogPosts } from "@/content/blog";
import { faqs } from "@/content/faq";
import { education, roles, sideRoles } from "@/content/experience";
import { launches } from "@/content/launches";
import { photo, profile, site } from "@/content/profile";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { processSteps, skillGroups } from "@/content/skills";
import { caseStudies } from "@/content/work";

const allContent = JSON.stringify({ profile, site, caseStudies, launches, skillGroups, processSteps, roles, sideRoles, education });

describe("NDA guard", () => {
  it("never names or links the jewellery client", () => {
    expect(allContent).not.toMatch(/gargi/i);
    expect(allContent).not.toMatch(/gargibypng/i);
  });

  it("keeps the NDA launch unlinked", () => {
    const nda = launches.filter((l) => l.status === "Under NDA");
    expect(nda.length).toBeGreaterThan(0);
    for (const l of nda) expect(l.links).toHaveLength(0);
  });
});

describe("no performance metrics", () => {
  it("has no percentages or 'N+' style figures in visible copy", () => {
    expect(allContent).not.toMatch(/\d+(\.\d+)?\s?%/);
    expect(allContent).not.toMatch(/\d[\d,]*\+/);
  });
});

describe("content integrity", () => {
  it("uses unique ids", () => {
    for (const list of [caseStudies, launches, skillGroups, roles]) {
      const ids = list.map((x) => x.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("links only over https", () => {
    const links = [...profile.links, ...launches.flatMap((l) => l.links)];
    for (const l of links) expect(l.href.startsWith("https://")).toBe(true);
  });

  it("has exactly one featured case study and one current role", () => {
    expect(caseStudies.filter((c) => c.featured)).toHaveLength(1);
    expect(roles.filter((r) => r.current)).toHaveLength(1);
  });

  it("gives every launch either links or a status", () => {
    for (const l of launches) expect(l.links.length > 0 || Boolean(l.status)).toBe(true);
  });
});

describe("SEO and GEO outputs", async () => {
  const { buildSchemaGraph, serializeJsonLd } = await import("@/lib/schema");
  const { buildLlmsTxt } = await import("@/lib/llms");
  const { faqs } = await import("@/content/faq");

  it("keeps the title and description inside search snippet limits", () => {
    expect(site.title.length).toBeLessThanOrEqual(60);
    expect(site.description.length).toBeGreaterThanOrEqual(120);
    expect(site.description.length).toBeLessThanOrEqual(160);
  });

  it("describes a Person linked to their public profiles", () => {
    const graph = buildSchemaGraph()["@graph"];
    const person = graph.find((n) => n["@type"] === "Person") as { sameAs: string[]; name: string };
    expect(person.name).toBe(profile.name);
    expect(person.sameAs).toEqual(expect.arrayContaining(profile.links.map((l) => l.href)));
    expect(graph.map((n) => n["@type"])).toEqual(expect.arrayContaining(["WebSite", "ProfilePage", "FAQPage"]));
  });

  it("escapes JSON-LD so it can't break out of its script tag", () => {
    expect(serializeJsonLd({ x: "</script><script>" })).not.toContain("</script>");
  });

  it("keeps generated outputs free of NDA names and metrics", () => {
    const out = serializeJsonLd(buildSchemaGraph()) + buildLlmsTxt() + JSON.stringify(faqs);
    expect(out).not.toMatch(/gargi/i);
    expect(out).not.toMatch(/\d+(\.\d+)?\s?%/);
  });

  it("covers every FAQ in llms.txt", () => {
    const txt = buildLlmsTxt();
    for (const f of faqs) expect(txt).toContain(f.question);
  });
});

describe("case study pages", async () => {
  const { buildCaseStudySchema } = await import("@/lib/schema");
  const sitemap = (await import("@/app/sitemap")).default;

  it("have unique, URL-safe slugs and snippet-sized descriptions", () => {
    const slugs = caseStudies.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const c of caseStudies) {
      expect(c.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(c.metaDescription.length).toBeGreaterThanOrEqual(120);
      expect(c.metaDescription.length).toBeLessThanOrEqual(160);
      expect(`${c.title} | ${profile.name}`.length).toBeLessThanOrEqual(60);
    }
  });

  it("are all in the sitemap", () => {
    const urls = sitemap().map((e) => e.url);
    for (const c of caseStudies) expect(urls).toContain(`${site.url}/work/${c.slug}/`);
  });

  it("carry an Article by the site's Person and a breadcrumb", () => {
    for (const c of caseStudies) {
      const graph = buildCaseStudySchema(c)["@graph"];
      const article = graph.find((n) => n["@type"] === "Article") as { author: { name: string } };
      expect(article.author.name).toBe(profile.name);
      expect(graph.some((n) => n["@type"] === "BreadcrumbList")).toBe(true);
    }
  });

  it("keep long-form copy free of NDA names and metrics", () => {
    const text = JSON.stringify(caseStudies.map((c) => c.page));
    expect(text).not.toMatch(/gargi/i);
    expect(text).not.toMatch(/\d+(\.\d+)?\s?%/);
  });
});

describe("blog posts", async () => {
  const { buildBlogPostSchema } = await import("@/lib/schema");
  const sitemap = (await import("@/app/sitemap")).default;
  const SUFFIX = " | Anurag Singh".length;
  const banned = /Glen\s?Raven|\bBNI\b|Delhi|Udyogo|Sugar\s?Gold|Salonline|Gargi|\bPNG\b|Buildnetic|\bRite\b/i;

  it("have unique, URL-safe slugs and snippet-sized titles and descriptions", () => {
    const slugs = blogPosts.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(blogPosts.map((p) => p.id)).size).toBe(blogPosts.length);
    for (const p of blogPosts) {
      expect(p.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(p.title.length + SUFFIX).toBeLessThanOrEqual(60);
      expect(p.metaDescription.length).toBeGreaterThanOrEqual(150);
      expect(p.metaDescription.length).toBeLessThanOrEqual(160);
      expect(p.body.length).toBeGreaterThan(0);
    }
  });

  it("are all in the sitemap", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(`${site.url}/blog/`);
    for (const p of blogPosts) expect(urls).toContain(`${site.url}/blog/${p.slug}/`);
  });

  it("carry a BlogPosting by the site's Person and a breadcrumb", () => {
    for (const p of blogPosts) {
      const graph = buildBlogPostSchema(p)["@graph"];
      const article = graph.find((n) => n["@type"] === "BlogPosting") as { author: { name: string } };
      expect(article.author.name).toBe(profile.name);
      expect(graph.some((n) => n["@type"] === "BreadcrumbList")).toBe(true);
    }
  });

  it("keep long-form copy in first person, free of NDA names, metrics, rates and the word 'freelance'", () => {
    const text = JSON.stringify(blogPosts);
    const thirdPerson = /\b(he|his|him)\b|Anurag Singh (is|built|designed|owned|leads|created|architected)/i;
    expect(text).not.toMatch(thirdPerson);
    expect(text).not.toMatch(banned);
    expect(text).not.toMatch(/\d+(\.\d+)?\s?%/);
    expect(text).not.toMatch(/\d[\d,]*\+/);
    expect(text).not.toMatch(/freelanc/i);
    expect(text).not.toMatch(/[₹$€£]\s?\d|\d\s?(USD|INR|\/hr|per hour|per month|lakh)|\brs\.?\s?\d/i);
  });
});

describe("IndexNow", () => {
  it("serves a key file that matches the configured key", async () => {
    const { readFile } = await import("node:fs/promises");
    const key = await readFile(`public/${site.indexNowKey}.txt`, "utf8");
    expect(key.trim()).toBe(site.indexNowKey);
  });
});

describe("photo and open source", () => {
  it("uses the real headshot as the Person image", async () => {
    const { buildSchemaGraph } = await import("@/lib/schema");
    const person = buildSchemaGraph()["@graph"].find((n: unknown) => (n as { "@type": string })["@type"] === "Person") as {
      image: { url: string };
    };
    expect(person.image.url).toBe(`${site.url}${photo.src}`);
    expect(existsSync(join(process.cwd(), "public", photo.src))).toBe(true);
    expect(existsSync(join(process.cwd(), "public", photo.small))).toBe(true);
    expect(existsSync(join(process.cwd(), "public", photo.avatar))).toBe(true);
  });

  it("publishes DevLens with its source code", async () => {
    const { buildCaseStudySchema } = await import("@/lib/schema");
    const devlens = caseStudies.find((c) => c.id === "devlens");
    expect(devlens?.repository?.url).toBe("https://github.com/Annurag-24/devlens");
    const graph = buildCaseStudySchema(devlens!)["@graph"] as { "@type": string }[];
    expect(graph.map((n) => n["@type"])).toContain("SoftwareSourceCode");
  });
});

describe("voice and employer privacy in the work section", () => {
  const employers = /\b(Buildnetic|Rite)\b/i;

  it("names no employer in any case study", () => {
    for (const c of caseStudies) {
      expect(JSON.stringify(c)).not.toMatch(employers);
    }
  });

  it("writes case studies, about and FAQ answers in first person", () => {
    const thirdPerson = /\b(he|his|him)\b|Anurag Singh (is|built|designed|owned|leads|created|architected)/i;
    for (const c of caseStudies) {
      expect(c.page.overview).not.toMatch(thirdPerson);
      expect(c.summary).not.toMatch(thirdPerson);
    }
    for (const p of profile.about) expect(p).not.toMatch(thirdPerson);
    for (const f of faqs) {
      expect(f.question).not.toMatch(/\b(he|his|him)\b/i);
      expect(f.answer).not.toMatch(thirdPerson);
    }
  });
});

describe("freelance case studies stay anonymous", () => {
  const clients =
    /Glen\s?Raven|\bBNI\b|Business Network International|Delhi|DDFS|Udyogo|Sugar\s?Gold|Augmont|Salonline|ManamVeda|MahaFace|Veyora|LumenWash|Gramin|LMV|Pinelab|Pine Labs/i;

  it("names no client, brand or product in any case study", () => {
    for (const c of caseStudies) expect(JSON.stringify(c)).not.toMatch(clients);
  });

  it("lists every case study on /work/ and in the sitemap, and a balanced set on the homepage", async () => {
    const { homeCaseStudies, HOME_COUNT } = await import("@/content/work");
    const { default: sitemap } = await import("@/app/sitemap");
    const urls = sitemap().map((e) => e.url);
    expect(homeCaseStudies).toHaveLength(HOME_COUNT);
    // One wide featured card, then pairs.
    expect((HOME_COUNT - 1) % 2).toBe(0);
    expect(urls).toContain(`${site.url}/work/`);
    for (const c of caseStudies) expect(urls).toContain(`${site.url}/work/${c.slug}/`);
    expect(new Set(caseStudies.map((c) => c.slug)).size).toBe(caseStudies.length);
  });
});

describe("expertise hubs and search titles", () => {
  const SUFFIX = " | Anurag Singh".length;
  const banned = /Glen\s?Raven|\bBNI\b|Delhi|Udyogo|Sugar\s?Gold|Salonline|Gargi|\bPNG\b|Buildnetic|\bRite\b/i;

  it("keeps every hub's title, description and FAQ in shape", async () => {
    const { topics } = await import("@/content/topics");
    expect(topics.length).toBeGreaterThanOrEqual(3);
    for (const t of topics) {
      expect(t.title.length + SUFFIX).toBeLessThanOrEqual(60);
      expect(t.description.length).toBeGreaterThanOrEqual(150);
      expect(t.description.length).toBeLessThanOrEqual(160);
      expect(t.intro[0]).toMatch(/^I'm Anurag Singh/);
      expect(t.faqs.length).toBeGreaterThanOrEqual(3);
      expect(caseStudies.filter(t.matches).length).toBeGreaterThanOrEqual(3);
      const text = JSON.stringify({ ...t, matches: undefined });
      expect(text).not.toMatch(banned);
      expect(text).not.toMatch(/\d+(\.\d+)?\s?%|\d[\d,]*\+/);
    }
  });

  it("gives every case study a keyword search title that fits in results", async () => {
    const { seoTitle } = await import("@/content/work");
    for (const c of caseStudies) expect(seoTitle(c).length + SUFFIX).toBeLessThanOrEqual(60);
  });

  it("puts every case study and hub in llms-full.txt, with no private names or metrics", async () => {
    const { buildLlmsFullTxt } = await import("@/lib/llms");
    const { topics } = await import("@/content/topics");
    const out = buildLlmsFullTxt();
    for (const c of caseStudies) expect(out).toContain(`/work/${c.slug}/`);
    for (const t of topics) expect(out).toContain(`/${t.slug}/`);
    expect(out).not.toMatch(/Gargi|\bPNG\b|Glen\s?Raven|Udyogo|Sugar\s?Gold/i);
    expect(out).not.toMatch(/\d+(\.\d+)?\s?%/);
  });
});

describe("freelance hire page", () => {
  it("fits search results and never shows prices or rates", async () => {
    const { hire } = await import("@/content/hire");
    const { topics } = await import("@/content/topics");
    expect(hire.title.length + " | Anurag Singh".length).toBeLessThanOrEqual(60);
    expect(hire.description.length).toBeGreaterThanOrEqual(150);
    expect(hire.description.length).toBeLessThanOrEqual(160);
    const text = JSON.stringify({ hire, topics: topics.map((t) => ({ ...t, matches: undefined })), profile, faqs });
    // Owner decision: no prices, rates or currency amounts anywhere.
    expect(text).not.toMatch(/[₹$€£]\s?\d|\d\s?(USD|INR|\/hr|per hour|per month|lakh)|\brs\.?\s?\d/i);
    expect(text).not.toMatch(/Gargi|\bPNG\b|Glen\s?Raven|Udyogo|Sugar\s?Gold/i);
  });

  it("is in the sitemap and llms.txt with working contact details", async () => {
    const { default: sitemap } = await import("@/app/sitemap");
    const { buildLlmsTxt } = await import("@/lib/llms");
    const { whatsappUrl } = await import("@/lib/contact");
    expect(sitemap().map((e) => e.url)).toContain(`${site.url}/hire-flutter-react-native-developer/`);
    const llms = buildLlmsTxt();
    expect(llms).toContain("/hire-flutter-react-native-developer/");
    expect(llms).toContain(profile.freelance.status);
    expect(whatsappUrl()).toMatch(/^https:\/\/wa\.me\/91\d{10}\?text=/);
  });
});

describe("markdown twins", () => {
  it("has one twin per public page and every /md/ link in sitemap.md resolves", async () => {
    const { markdownPages, buildSitemapMd } = await import("@/lib/markdown");
    const { topics } = await import("@/content/topics");
    const pages = markdownPages();
    expect(Object.keys(pages)).toHaveLength(4 + topics.length + caseStudies.length + blogPosts.length);
    const links = [...buildSitemapMd().matchAll(/\/md\/([a-z0-9-]+)\.md/g)].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(caseStudies.length);
    for (const name of links) expect(pages[name], name).toBeTruthy();
    for (const body of Object.values(pages)) {
      for (const m of body.matchAll(/\/md\/([a-z0-9-]+)\.md/g)) expect(pages[m[1]], m[1]).toBeTruthy();
      expect(body).not.toMatch(/Gargi|\bPNG\b/);
    }
  });
});

describe("identity links", () => {
  it("ties every hiring-platform profile to the Person entity", async () => {
    const { hiringProfiles } = await import("@/content/profile");
    const { buildSchemaGraph } = await import("@/lib/schema");
    const { buildLlmsTxt } = await import("@/lib/llms");
    const graph = JSON.stringify(buildSchemaGraph({ part: "site" }));
    for (const p of hiringProfiles) expect(graph).toContain(p.href);
    const llms = buildLlmsTxt();
    for (const p of hiringProfiles.filter((h) => h.inText)) expect(llms).toContain(p.href);
  });

  it("keeps service pages and buyer guides distinct", async () => {
    const { topics } = await import("@/content/topics");
    expect(new Set(topics.map((t) => t.slug)).size).toBe(topics.length);
    expect(new Set(topics.map((t) => t.title)).size).toBe(topics.length);
    expect(topics.filter((t) => t.kind === "guide").length).toBeGreaterThanOrEqual(1);
  });
});

describe("availability wording", () => {
  it("never uses the word freelance in public copy, llms.txt or Markdown", async () => {
    const { hire } = await import("@/content/hire");
    const { topics } = await import("@/content/topics");
    const { launches } = await import("@/content/launches");
    const { roles, sideRoles } = await import("@/content/experience");
    const { buildLlmsTxt, buildLlmsFullTxt } = await import("@/lib/llms");
    const { markdownPages } = await import("@/lib/markdown");
    const visible = JSON.stringify({
      hire,
      topics: topics.map((t) => ({ ...t, matches: undefined })),
      profile: { ...profile, freelance: undefined },
      status: profile.freelance,
      faqs,
      launches,
      roles,
      sideRoles,
      caseStudies,
      blogPosts,
    });
    for (const text of [visible, buildLlmsTxt(), buildLlmsFullTxt(), ...Object.values(markdownPages())]) {
      expect(text).not.toMatch(/freelanc/i);
    }
  });
});

describe("preview images", () => {
  it("has a generated preview image for the hire page, every hub, the work index and every case study", async () => {
    const { hire } = await import("@/content/hire");
    const { topics } = await import("@/content/topics");
    const names = [hire.slug, "work", ...topics.map((t) => t.slug), ...caseStudies.map((c) => `work-${c.slug}`)];
    for (const n of names) expect(existsSync(join(process.cwd(), "public", "og", `${n}.jpg`)), n).toBe(true);
  });

  it("has a generated preview image for the blog index and every post", () => {
    const names = ["blog", ...blogPosts.map((p) => `blog-${p.slug}`)];
    for (const n of names) expect(existsSync(join(process.cwd(), "public", "og", `${n}.jpg`)), n).toBe(true);
  });
});
