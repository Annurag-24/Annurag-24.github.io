/** Shared content types. Every section renders from these typed modules. */

export type ExternalLink = {
  label: string;
  href: `https://${string}`;
};

export type MockKind = "payments" | "kyc" | "vitals" | "shipment" | "feed" | "inspector" | "route" | "chart" | "swatches";

export type CaseStudy = {
  id: string;
  /** URL segment for /work/[slug]. Lowercase, hyphenated, keyword-first. */
  slug: string;
  title: string;
  /** 150-160 characters, for the case page's meta description. */
  metaDescription: string;
  domain: string;
  summary: string;
  role: string;
  stack: readonly string[];
  mock: MockKind;
  featured?: boolean;
  /** Public source code, for open-source work. Rendered as a link and as SoftwareSourceCode. */
  repository?: { url: string; license: string; languages: readonly string[] };
  /** Long-form case page content. Facts only: no client names, no metrics. */
  page: {
    overview: string;
    challenge: string;
    approach: readonly string[];
    decisions: readonly { title: string; body: string }[];
  };
};

export type Launch = {
  id: string;
  name: string;
  summary: string;
  links: readonly ExternalLink[];
  /** Shown instead of links when the work can't be linked. */
  status?: "Under NDA" | "Private repository";
};

export type SkillGroup = {
  id: string;
  title: string;
  summary: string;
  items: readonly string[];
};

export type ProcessStep = {
  title: string;
  detail: string;
};

export type Role = {
  id: string;
  period: string;
  title: string;
  company: string;
  location: string;
  current?: boolean;
  highlights: readonly string[];
};

export type SideRole = {
  title: string;
  org: string;
  detail: string;
  period: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: readonly string[] };

export type BlogPost = {
  id: string;
  /** URL segment for /blog/[slug]. Lowercase, hyphenated, keyword-first. */
  slug: string;
  /** ≤ 45 characters before the " | Anurag Singh" suffix. */
  title: string;
  /** On-page headline: can be longer and more descriptive than `title`. */
  h1: string;
  /** 150-160 characters, for the post's meta description. */
  metaDescription: string;
  /** One or two sentences, shown on the blog index card. */
  summary: string;
  tags: readonly string[];
  /** ISO date, e.g. "2026-12-22". */
  publishedAt: string;
  /** Long-form body. Facts only: no client or employer names, no metrics. */
  body: readonly BlogBlock[];
};
