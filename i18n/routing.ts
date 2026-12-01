import { defineRouting } from "next-intl/routing";

// English has no prefix; Spanish lives under /es.
export const routing = defineRouting({
  locales: ["en", "es"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: false,
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
