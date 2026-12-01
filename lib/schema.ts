import type { Location, Service } from "../content/types";
import type { Locale } from "../i18n/routing";
import { site } from "../content/site";
import { absolute, baseUrl } from "./seo";

export const organization = (locale: Locale) => ({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: baseUrl, description: site.description[locale], telephone: site.phone });

export const localBusiness = (l: Location, locale: Locale) => ({
  "@context": "https://schema.org", "@type": "BikeStore", name: `${site.name} ${l.name}`, url: absolute(`/locations/${l.slug}`, locale), telephone: l.phone,
  address: { "@type": "PostalAddress", streetAddress: l.street, addressLocality: l.city, postalCode: l.postcode },
});

export const serviceSchema = (s: Service, locale: Locale, areas: string[]) => ({
  "@context": "https://schema.org", "@type": "Service", name: s.name[locale], description: s.summary[locale], provider: { "@type": "Organization", name: site.name }, areaServed: areas,
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbs = (locale: Locale, trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: absolute(t.path, locale) })),
});
