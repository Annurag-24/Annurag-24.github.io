import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/profile";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: "Anurag Singh" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Anurag Singh: apps for every screen, teams that ship them",
    description: "Senior Software Engineer and Module Lead. Flutter, React Native, native mobile and React, across FinTech, HealthTech and supply chain.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0F1014",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}
