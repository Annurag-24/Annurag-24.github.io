import { blogPosts } from "@/content/blog";
import { education, roles } from "@/content/experience";
import { faqs } from "@/content/faq";
import { hiringProfiles, photo, profile, site } from "@/content/profile";
import { caseStudies } from "@/content/work";
import { hire } from "@/content/hire";
import type { Topic } from "@/content/topics";
import type { BlogPost, CaseStudy } from "@/content/types";
import { blogIndexUrl, blogUrl, experienceUrl, topicUrl, workIndexUrl, workUrl } from "@/lib/routes";

const PERSON_ID = `${site.url}/#person`;
const WEBSITE_ID = `${site.url}/#website`;
const PAGE_ID = `${site.url}/#profilepage`;

/**
 * One JSON-LD graph describing the person, the site and the page, built
 * from the same typed content the page renders so the two never drift.
 */
export function buildSchemaGraph({ part = "all" }: { part?: "all" | "site" | "home" } = {}) {
  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    alternateName: profile.alternateName,
    url: site.url,
    image: {
      "@type": "ImageObject",
      "@id": `${site.url}/#photo`,
      url: `${site.url}${photo.src}`,
      contentUrl: `${site.url}${photo.src}`,
      width: photo.width,
      height: photo.height,
      caption: photo.alt,
    },
    email: `mailto:${profile.email}`,
    telephone: `+${profile.whatsapp.number}`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "project inquiries",
      email: profile.email,
      telephone: `+${profile.whatsapp.number}`,
      url: `${site.url}/${hire.slug}/`,
      areaServed: "Worldwide",
    },
    jobTitle: profile.jobTitle,
    description: profile.about[0],
    worksFor: { "@type": "Organization", name: profile.employer.name },
    address: { "@type": "PostalAddress", addressLocality: profile.city, addressCountry: profile.countryCode },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school.replace(/, Mumbai$/, ""), address: "Mumbai, India" },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: education.degree,
    },
    knowsAbout: profile.knowsAbout,
    hasOfferCatalog: { "@id": `${site.url}/${hire.slug}/#services` },
    hasOccupation: {
      "@type": "Occupation",
      name: profile.jobTitle,
      occupationLocation: { "@type": "City", name: `${profile.city}, India` },
      skills: profile.knowsAbout.join(", "),
    },
    sameAs: [...profile.links.map((l) => l.href), ...hiringProfiles.map((p) => p.href)],
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: "en-IN",
    publisher: { "@id": PERSON_ID },
  };

  const page = {
    "@type": "ProfilePage",
    "@id": PAGE_ID,
    url: site.url,
    name: site.title,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
    dateModified: site.lastUpdated,
    inLanguage: "en-IN",
    hasPart: [
      {
        "@type": "ItemList",
        name: "Selected work",
        itemListElement: caseStudies.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            "@id": `${workUrl(c.slug)}#article`,
            url: workUrl(c.slug),
            name: c.title,
            description: c.summary,
            genre: c.domain.split(",")[0],
            keywords: c.stack.join(", "),
            creator: { "@id": PERSON_ID },
          },
        })),
      },
    ],
  };

  const faq = {
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    isPartOf: { "@id": PAGE_ID },
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  // ProfilePage and FAQPage describe the homepage only; other pages get the
  // Person and WebSite entities so their own markup can reference them.
  const graph = part === "site" ? [person, website] : part === "home" ? [page, faq] : [person, website, page, faq];
  return { "@context": "https://schema.org", "@graph": graph };
}

/** Serialises JSON-LD safely for inline <script> tags (no `</script>` breakout). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Article + BreadcrumbList for a case study page, authored by the site's Person. */
export function buildCaseStudySchema(study: import("@/content/types").CaseStudy) {
  const url = workUrl(study.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: study.title,
        description: study.metaDescription,
        url,
        mainEntityOfPage: url,
        image: `${site.url}/og/work-${study.slug}.jpg`,
        inLanguage: "en-IN",
        datePublished: site.lastUpdated,
        dateModified: site.lastUpdated,
        author: { "@type": "Person", "@id": PERSON_ID, name: profile.name, url: site.url, image: `${site.url}${photo.src}` },
        publisher: { "@type": "Person", "@id": PERSON_ID, name: profile.name },
        isPartOf: { "@id": WEBSITE_ID },
        about: study.stack.map((name) => ({ "@type": "Thing", name })),
        keywords: [...study.stack, study.domain.split(",")[0]].join(", "),
      },
      ...(study.repository
        ? [
            {
              "@type": "SoftwareSourceCode",
              "@id": `${url}#code`,
              name: study.title.split(",")[0],
              description: study.summary,
              codeRepository: study.repository.url,
              license: `https://spdx.org/licenses/${study.repository.license}.html`,
              programmingLanguage: study.repository.languages,
              author: { "@id": PERSON_ID },
              subjectOf: { "@id": `${url}#article` },
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Work", item: workIndexUrl },
          { "@type": "ListItem", position: 3, name: study.title, item: url },
        ],
      },
    ],
  };
}

/** CollectionPage + ItemList + BreadcrumbList for /work/. */
export function buildWorkIndexSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${workIndexUrl}#page`,
        url: workIndexUrl,
        name: `Case studies by ${profile.name}`,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
        dateModified: site.lastUpdated,
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: caseStudies.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: workUrl(c.slug),
            name: c.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Work", item: workIndexUrl },
        ],
      },
    ],
  };
}

/** BlogPosting + BreadcrumbList for one blog post, authored by the site's Person. */
export function buildBlogPostSchema(post: BlogPost) {
  const url = blogUrl(post.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.h1,
        description: post.metaDescription,
        url,
        mainEntityOfPage: url,
        image: `${site.url}/og/blog-${post.slug}.jpg`,
        inLanguage: "en-IN",
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        author: { "@type": "Person", "@id": PERSON_ID, name: profile.name, url: site.url, image: `${site.url}${photo.src}` },
        publisher: { "@type": "Person", "@id": PERSON_ID, name: profile.name },
        isPartOf: { "@id": WEBSITE_ID },
        keywords: post.tags.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: blogIndexUrl },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
}

/** CollectionPage + ItemList + BreadcrumbList for /blog/. */
export function buildBlogIndexSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${blogIndexUrl}#page`,
        url: blogIndexUrl,
        name: `Blog by ${profile.name}`,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
        dateModified: site.lastUpdated,
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: blogPosts.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: blogUrl(p.slug),
            name: p.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: blogIndexUrl },
        ],
      },
    ],
  };
}

/** WebPage + FAQPage + ItemList + BreadcrumbList for an expertise hub. */
export function buildTopicSchema(topic: Topic, studies: readonly CaseStudy[]) {
  const url = topicUrl(topic.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: topic.h1,
        description: topic.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
        dateModified: site.lastUpdated,
        inLanguage: "en-IN",
        hasPart: {
          "@type": "ItemList",
          name: `${topic.h1}: case studies`,
          itemListElement: studies.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: workUrl(c.slug), name: c.title })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: topic.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: topic.h1, item: url },
        ],
      },
    ],
  };
}

/** Services, FAQ and breadcrumb for the hire page. No prices by owner decision. */
export function buildHireSchema() {
  const url = `${site.url}/${hire.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: hire.h1,
        description: hire.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        dateModified: site.lastUpdated,
        inLanguage: "en-IN",
        mainEntity: { "@id": `${url}#services` },
      },
      {
        "@type": "OfferCatalog",
        "@id": `${url}#services`,
        name: "Development services",
        itemListElement: hire.services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.body,
            provider: { "@id": PERSON_ID },
            areaServed: [{ "@type": "Country", name: "India" }, "Worldwide"],
            serviceType: "Software development",
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: hire.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Hire me", item: url },
        ],
      },
    ],
  };
}

/** WebPage + ItemList of employment roles + BreadcrumbList for the experience page. */
export function buildExperienceSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${experienceUrl}#page`,
        url: experienceUrl,
        name: `Experience of ${profile.name}`,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        dateModified: site.lastUpdated,
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: roles.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${r.title}, ${r.company}`,
            item: {
              "@type": "Role",
              roleName: r.title,
              startDate: r.start,
              ...(r.end ? { endDate: r.end } : {}),
              description: r.highlights.join(" "),
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Experience", item: experienceUrl },
        ],
      },
    ],
  };
}
