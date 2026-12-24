import type { Metadata } from "next";
import Link from "next/link";

/**
 * A former address. GitHub Pages can't send server redirects, so this static
 * page redirects in the browser and points its canonical at the new URL. It carries no
 * noindex: Google reads noindex plus a canonical to another URL as a conflict.
 */
const TARGET = "/mobile-app-developer-mumbai/";

export const metadata: Metadata = {
  title: "Android and iOS developer, Mumbai",
  alternates: { canonical: TARGET },
};

export default function MovedPage() {
  return (
    <main id="main" className="grid min-h-svh place-items-center p-8 text-center">
      <meta httpEquiv="refresh" content={`0; url=${TARGET}`} />
      <p>
        This page has moved to{" "}
        <Link href={TARGET} className="font-semibold text-coral underline">
          Android and iOS developer, Mumbai
        </Link>
        .
      </p>
    </main>
  );
}
