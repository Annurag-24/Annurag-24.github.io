import type { Launch } from "./types";

/**
 * Independent client work. The jewellery client is under an active NDA:
 * never add its name or links here. tests/content.test.ts enforces this.
 */
export const launches: readonly Launch[] = [
  {
    id: "jewellery",
    name: "Jewellery retailer",
    summary: "Storefront and Android app for an established jewellery business.",
    links: [],
    status: "Under NDA",
  },
  {
    id: "agrioxen",
    name: "Agrioxen",
    summary: "Agri commerce: Flutter customer, delivery and admin apps, plus a PHP web app.",
    links: [
      { label: "agrioxen.in", href: "https://agrioxen.in" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.agrioxen.ecommerce" },
    ],
  },
  {
    id: "workpluss",
    name: "WorkPluss",
    summary: "Jobs platform with a public website and a published Android app.",
    links: [
      { label: "workpluss.com", href: "https://workpluss.com" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.jobs.workpluss" },
    ],
  },
  {
    id: "kyne",
    name: "Kyne",
    summary: "Booking app for beauty professionals, published on Android.",
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.kyne.professional" }],
  },
  {
    id: "quantarch",
    name: "Quantarch",
    summary: "Full-stack business app: React and Vite on a Laravel 12 API with Sanctum auth.",
    links: [],
    status: "Private repository",
  },
  {
    id: "shrutratna",
    name: "Shrutratna",
    summary: "Business web app in React 19 with Redux Toolkit, routing and i18n, on a PHP back end.",
    links: [],
    status: "Private repository",
  },
];
