import { buildSchemaGraph, serializeJsonLd } from "@/lib/schema";

/** Site-wide structured data: Person, WebSite, ProfilePage and FAQPage. */
export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      // Built from typed content and escaped by serializeJsonLd.
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildSchemaGraph()) }}
    />
  );
}
