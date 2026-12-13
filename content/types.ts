/** Shared content types. Every section renders from these typed modules. */

export type ExternalLink = {
  label: string;
  href: `https://${string}`;
};

export type MockKind = "payments" | "kyc" | "vitals" | "shipment" | "feed";

export type CaseStudy = {
  id: string;
  title: string;
  domain: string;
  summary: string;
  role: string;
  stack: readonly string[];
  mock: MockKind;
  featured?: boolean;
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
