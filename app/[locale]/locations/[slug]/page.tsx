import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { locations } from "@/content/locations";
import { services } from "@/content/services";
import { readLocale } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { breadcrumbs, localBusiness } from "@/lib/schema";
import { Container, JsonLd, LinkCard, PageHero } from "@/components/ui";
import type { Locale } from "@/i18n/routing";

export const generateStaticParams = () => locations.map((l) => ({ slug: l.slug }));
export const dynamicParams = false;

const title = (name: string, locale: Locale) => (locale === "es" ? `Taller de bicicletas en ${name}` : `Bike workshop in ${name}`);

export async function generateMetadata({ params }: PageProps<"/[locale]/locations/[slug]">) {
  const locale = await readLocale(params);
  const { slug } = await params;
  const l = locations.find((x) => x.slug === slug);
  return l ? pageMeta(`/locations/${slug}`, locale, title(l.name, locale), l.summary[locale]) : {};
}

export default async function LocationPage({ params }: PageProps<"/[locale]/locations/[slug]">) {
  const locale = await readLocale(params);
  const { slug } = await params;
  const l = locations.find((x) => x.slug === slug);
  if (!l) notFound();
  const t = await getTranslations();
  const facts = [
    [t("common.address"), `${l.street}, ${l.postcode} ${l.city}`],
    [t("common.hours"), l.hours[locale]],
    [t("common.phone"), l.phone],
  ];
  return (
    <>
      <PageHero title={title(l.name, locale)} lead={l.summary[locale]} />
      <Container className="py-12">
        <dl className="grid gap-4 md:grid-cols-3">{facts.map(([k, v]) => <div key={k} className="rounded-card border border-line bg-card p-5"><dt className="text-sm font-semibold uppercase text-muted">{k}</dt><dd className="mt-1">{v}</dd></div>)}</dl>
        <h2 className="mb-4 mt-10 text-2xl font-bold">{t("common.servicesAt")}</h2>
        <ul className="grid gap-4 md:grid-cols-3">{services.filter((s) => l.services.includes(s.slug)).map((s) => <LinkCard key={s.slug} href={`/services/${s.slug}`} title={s.name[locale]} text={s.summary[locale]} />)}</ul>
      </Container>
      <JsonLd data={localBusiness(l, locale)} />
      <JsonLd data={breadcrumbs(locale, [{ name: t("common.home"), path: "/" }, { name: t("nav.locations"), path: "/locations" }, { name: l.name, path: `/locations/${slug}` }])} />
    </>
  );
}
