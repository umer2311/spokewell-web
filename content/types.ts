import type { Locale } from "../i18n/routing.ts";

/** Every visible text exists in each language. A missing one fails the type check. */
export type Localized<T = string> = Record<Locale, T>;

export type Faq = { question: Localized; answer: Localized };
export type Service = { slug: string; icon: "wrench" | "van" | "fleet" | "bolt"; name: Localized; summary: Localized; body: Localized; included: Localized<string[]>; turnaround: Localized; faqs: Faq[] };
export type Location = { slug: string; name: string; area: Localized; summary: Localized; street: string; city: string; postcode: string; phone: string; hours: Localized; services: string[] };
export type Post = { slug: string; date: string; title: Localized; summary: Localized; body: Localized<string[]> };
export type Campaign = { slug: string; title: Localized; lead: Localized; points: Localized<string[]>; cta: Localized; endsOn: string };
