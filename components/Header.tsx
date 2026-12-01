"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { site } from "@/content/site";

const links = ["services", "locations", "blog", "faq", "about", "contact"] as const;

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const locale = useLocale();
  const items = links.map((key) => (
    <li key={key}>
      <Link href={`/${key}`} aria-current={pathname.startsWith(`/${key}`) ? "page" : undefined} className="block py-2 hover:text-brand aria-[current=page]:font-bold aria-[current=page]:text-brand">{t(key)}</Link>
    </li>
  ));
  const languages = (
    <nav aria-label={t("language")} className="flex gap-1 text-sm">
      {routing.locales.map((l) => (
        <Link key={l} href={pathname} locale={l} hrefLang={l} aria-current={l === locale ? "true" : undefined} className="rounded-full px-2.5 py-1 uppercase aria-[current=true]:bg-ink aria-[current=true]:text-white">{l}</Link>
      ))}
    </nav>
  );
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
        <Link href="/" className="font-display text-xl font-bold">{site.name}<span className="text-brand">.</span></Link>
        <nav aria-label={t("menu")} className="hidden lg:block"><ul className="flex gap-5">{items}</ul></nav>
        <div className="ml-auto flex items-center gap-3">
          {languages}
          <Link href="/quote" className="hidden rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark sm:block">{t("quote")}</Link>
        </div>
        <details key={pathname} className="w-full lg:hidden">
          <summary className="cursor-pointer py-1 font-semibold">{t("menu")}</summary>
          <ul className="pb-2">{items}<li><Link href="/quote" className="block py-2 font-bold text-brand">{t("quote")}</Link></li></ul>
        </details>
      </div>
    </header>
  );
}
