import type { Metadata } from "next";
import { routing, type Locale } from "../i18n/routing";
import { site } from "../content/site";

export const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")).replace(/\/$/, "");

/** Search engines are kept out unless the site is explicitly made indexable. */
export const indexable = process.env.SITE_INDEXABLE === "true";

export function localePath(path: string, locale: Locale) {
  const clean = path === "/" ? "" : path;
  return locale === routing.defaultLocale ? clean || "/" : `/${locale}${clean}`;
}

export const absolute = (path: string, locale: Locale) => `${baseUrl}${localePath(path, locale)}`.replace(/\/$/, "");

export const alternates = (path: string) => ({
  ...Object.fromEntries(routing.locales.map((l) => [l, absolute(path, l)])),
  "x-default": absolute(path, routing.defaultLocale),
});

export function pageMeta(path: string, locale: Locale, title: string, description: string): Metadata {
  return {
    title: path === "/" ? { absolute: `${title} | ${site.name}` } : title,
    description,
    alternates: { canonical: absolute(path, locale), languages: alternates(path) },
    openGraph: { title, description, url: absolute(path, locale), siteName: site.name, locale, type: "website" },
  };
}
