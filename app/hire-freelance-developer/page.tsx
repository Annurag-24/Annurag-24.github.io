import type { Metadata } from "next";
import Link from "next/link";
import { hire } from "@/content/hire";

/**
 * The hire page's previous address. GitHub Pages can't send server
 * redirects, so this static page redirects in the browser, points its
 * canonical at the new URL and stays out of the index.
 */
const TARGET = `/${hire.slug}/`;

export const metadata: Metadata = {
  title: hire.title,
  alternates: { canonical: TARGET },
  robots: { index: false, follow: true },
};

export default function MovedHirePage() {
  return (
    <main className="grid min-h-svh place-items-center p-8 text-center">
      <meta httpEquiv="refresh" content={`0; url=${TARGET}`} />
      <p>
        This page has moved to{" "}
        <Link href={TARGET} className="font-semibold text-coral underline">
          {hire.h1}
        </Link>
        .
      </p>
    </main>
  );
}
