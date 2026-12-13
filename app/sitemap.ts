import type { MetadataRoute } from "next";
import { site } from "@/content/profile";
import { caseStudies } from "@/content/work";
import { topics } from "@/content/topics";
import { topicUrl, workIndexUrl, workUrl } from "@/lib/routes";

// Prerendered into the static export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: site.lastUpdated, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/hire-flutter-react-native-developer/`, lastModified: site.lastUpdated, changeFrequency: "monthly", priority: 0.95 },
    ...topics.map((t) => ({ url: topicUrl(t.slug), lastModified: site.lastUpdated, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: workIndexUrl, lastModified: site.lastUpdated, changeFrequency: "monthly", priority: 0.9 },
    ...caseStudies.map((c) => ({
      url: workUrl(c.slug),
      lastModified: site.lastUpdated,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/llms.txt`, lastModified: site.lastUpdated, changeFrequency: "monthly", priority: 0.3 },
  ];
}
