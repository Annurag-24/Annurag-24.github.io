import { site } from "@/content/profile";

/**
 * Paths end in "/" because the static export uses trailingSlash, so GitHub
 * Pages serves each page as a directory index (work/<slug>/index.html).
 */
export const workPath = (slug: string) => `/work/${slug}/`;
export const workUrl = (slug: string) => `${site.url}${workPath(slug)}`;
