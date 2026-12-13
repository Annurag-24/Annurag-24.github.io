import { describe, expect, it } from "vitest";
import { education, roles, sideRoles } from "@/content/experience";
import { launches } from "@/content/launches";
import { profile, site } from "@/content/profile";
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
