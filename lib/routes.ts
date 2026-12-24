import { site } from "@/content/profile";

/**
 * Paths end in "/" because the static export uses trailingSlash, so GitHub
 * Pages serves each page as a directory index (work/<slug>/index.html).
 */
export const workPath = (slug: string) => `/work/${slug}/`;
export const workUrl = (slug: string) => `${site.url}${workPath(slug)}`;

/** The index of every case study. */
export const WORK_INDEX_PATH = "/work/";
export const workIndexUrl = `${site.url}${WORK_INDEX_PATH}`;

export const topicPath = (slug: string) => `/${slug}/`;
export const topicUrl = (slug: string) => `${site.url}${topicPath(slug)}`;

export const blogPath = (slug: string) => `/blog/${slug}/`;
export const blogUrl = (slug: string) => `${site.url}${blogPath(slug)}`;

/** The index of every blog post. */
export const BLOG_INDEX_PATH = "/blog/";
export const blogIndexUrl = `${site.url}${BLOG_INDEX_PATH}`;

export const EXPERIENCE_PATH = "/experience/";
export const experienceUrl = `${site.url}${EXPERIENCE_PATH}`;
