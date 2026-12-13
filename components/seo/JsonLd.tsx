import { buildSchemaGraph, serializeJsonLd } from "@/lib/schema";

/**
 * Structured data. The layout renders part="site" (Person and WebSite) on
 * every page; the homepage adds part="home" (ProfilePage and FAQPage), so FAQ
 * markup appears once and other pages' own schema can reference the Person.
 */
export function JsonLd({ part }: { part: "site" | "home" }) {
  return (
    <script
      type="application/ld+json"
      // Built from typed content and escaped by serializeJsonLd.
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildSchemaGraph({ part })) }}
    />
  );
}
