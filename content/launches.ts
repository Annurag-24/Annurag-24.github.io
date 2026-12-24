import type { Launch } from "./types";

/**
 * Independent client work, anonymised by policy: no client, brand or product
 * names, no store links, no client-size claims. Describe the industry and the
 * work only. tests/site.test.ts enforces this.
 */
export const launches: readonly Launch[] = [
  {
    id: "jewellery-retail",
    name: "Jewellery retail apps",
    summary: "Native Android and iOS features for the customer apps of two jewellery retail brands.",
    links: [],
    status: "Under NDA",
  },
  {
    id: "jewellery",
    name: "Jewellery retail storefront",
    summary: "Storefront and Android shopping app for a jewellery retailer.",
    links: [],
    status: "Under NDA",
  },
  {
    id: "commerce-platform",
    name: "Commerce platform",
    summary: "Flutter customer, delivery and admin app suite for Android and iOS, plus a PHP web app.",
    links: [],
    status: "Client name withheld",
  },
  {
    id: "employment-platform",
    name: "Employment platform",
    summary: "Jobs platform with a public website and a published Android app.",
    links: [],
    status: "Client name withheld",
  },
  {
    id: "beauty-booking",
    name: "Beauty services booking platform",
    summary: "Professional-side booking app for beauty-services providers, published on Android.",
    links: [],
    status: "Client name withheld",
  },
  {
    id: "business-app-laravel",
    name: "Business web application",
    summary: "Full-stack business app: React and Vite on a Laravel 12 API with Sanctum auth.",
    links: [],
    status: "Private repository",
  },
  {
    id: "business-app-php",
    name: "Business web application, multilingual",
    summary: "Business web app in React 19 with Redux Toolkit, routing and i18n, on a PHP back end.",
    links: [],
    status: "Private repository",
  },
];
