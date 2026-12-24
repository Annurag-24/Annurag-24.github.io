import { MotionProvider } from "@/components/ui/MotionProvider";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JsonLd } from "@/components/seo/JsonLd";
import { hiringProfiles, profile, site } from "@/content/profile";
import "./globals.css";

// Self-hosted from @fontsource so builds never depend on a font CDN.
const outfit = localFont({
  variable: "--font-outfit",
  display: "swap",
  src: [
    { path: "../node_modules/@fontsource/outfit/files/outfit-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/outfit/files/outfit-latin-700-normal.woff2", weight: "700" },
  ],
});

// Body text: "optional" lets the size-matched fallback paint immediately on a
// slow first visit instead of re-rendering the largest paragraph later (LCP).
const figtree = localFont({
  variable: "--font-figtree",
  display: "optional",
  src: [
    { path: "../node_modules/@fontsource/figtree/files/figtree-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/figtree/files/figtree-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/figtree/files/figtree-latin-700-normal.woff2", weight: "700" },
  ],
});

const shareTitle = "Anurag Singh: Senior Software Engineer and Module Lead";
const shareDescription =
  "Mobile and web engineering lead in Mumbai. Native Android and iOS, Flutter and React, across FinTech, HealthTech and supply chain.";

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
  // Set these as GitHub repository variables (Settings, Secrets and variables, Variables) once the site is verified.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F4",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${outfit.variable} ${figtree.variable}`}>
      <head>
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM-readable summary" />
        {/* rel="me" ties this site to the same person's public profiles. */}
        {[...profile.links, ...hiringProfiles].map((l) => (
          <link key={l.href} rel="me" href={l.href} />
        ))}
      </head>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-cream px-5 py-3 font-semibold text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <JsonLd part="site" />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
