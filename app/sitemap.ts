import type { MetadataRoute } from "next";
import { site } from "@/content/profile";

// Prerendered into the static export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: site.lastUpdated, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/llms.txt`, lastModified: site.lastUpdated, changeFrequency: "monthly", priority: 0.3 },
  ];
}
