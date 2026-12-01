import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { site } from "@/content/site";
import { campaigns } from "@/content/campaigns";
import type { Locale } from "@/i18n/routing";

export function Footer({ locale }: { locale: Locale }) {
  const t = useTranslations();
  return (
    <footer className="mt-16 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold">{site.name}</p>
          <p className="mt-2 text-white/75">{site.description[locale]}</p>
        </div>
        <ul className="space-y-1">
          {(["services", "locations", "blog", "faq", "contact"] as const).map((k) => <li key={k}><Link href={`/${k}`} className="hover:underline">{t(`nav.${k}`)}</Link></li>)}
        </ul>
        <ul className="space-y-1">
          <li>{site.email}</li>
          <li>{site.phone}</li>
          {campaigns.map((c) => <li key={c.slug}><Link href={`/campaigns/${c.slug}`} className="text-accent hover:underline">{c.title[locale]}</Link></li>)}
        </ul>
      </div>
      <p className="border-t border-white/15 px-5 py-4 text-center text-sm text-white/70">{t("footer.disclaimer")}</p>
    </footer>
  );
}
