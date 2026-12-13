import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { INTRO_SKIP_SCRIPT } from "@/lib/intro";
import { JsonLd } from "@/components/seo/JsonLd";
import { profile, site } from "@/content/profile";
import "./globals.css";

// Self-hosted from @fontsource so builds never depend on a font CDN.
const outfit = localFont({
  variable: "--font-outfit",
  display: "swap",
  src: [
    { path: "../node_modules/@fontsource/outfit/files/outfit-latin-500-normal.woff2", weight: "500" },
    { path: "../node_modules/@fontsource/outfit/files/outfit-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/outfit/files/outfit-latin-700-normal.woff2", weight: "700" },
    { path: "../node_modules/@fontsource/outfit/files/outfit-latin-800-normal.woff2", weight: "800" },
  ],
});

const figtree = localFont({
  variable: "--font-figtree",
  display: "swap",
  src: [
    { path: "../node_modules/@fontsource/figtree/files/figtree-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/figtree/files/figtree-latin-500-normal.woff2", weight: "500" },
    { path: "../node_modules/@fontsource/figtree/files/figtree-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/figtree/files/figtree-latin-700-normal.woff2", weight: "700" },
  ],
});

const shareTitle = "Anurag Singh: apps for every screen, teams that ship them";
const shareDescription =
  "Senior Software Engineer and Module Lead in Mumbai. Flutter, React Native, native mobile and React, across FinTech, HealthTech and supply chain.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  publisher: profile.name,
  alternates: { canonical: "/" },
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    locale: site.locale,
    title: shareTitle,
    description: shareDescription,
    firstName: "Anurag",
    lastName: "Singh",
    username: "annuragsingh",
  },
  twitter: { card: "summary_large_image", title: shareTitle, description: shareDescription },
  // Set these in Vercel → Settings → Environment Variables once the site is verified.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#0F1014",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${outfit.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SKIP_SCRIPT }} />
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM-readable summary" />
        {/* rel="me" ties this site to the same person's public profiles. */}
        {profile.links.map((l) => (
          <link key={l.href} rel="me" href={l.href} />
        ))}
      </head>
      <body>
        <JsonLd part="site" />
        {children}
      </body>
    </html>
  );
}
