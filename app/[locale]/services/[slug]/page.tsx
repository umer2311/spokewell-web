import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { services } from "@/content/services";
import { locations } from "@/content/locations";
import { readLocale } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { breadcrumbs, faqPage, serviceSchema } from "@/lib/schema";
import { Button, Container, FaqList, JsonLd, PageHero } from "@/components/ui";

export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">) {
  const locale = await readLocale(params);
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? pageMeta(`/services/${slug}`, locale, s.name[locale], s.summary[locale]) : {};
}

export default async function ServicePage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const locale = await readLocale(params);
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const t = await getTranslations();
  const faq = s.faqs.map((f) => ({ q: f.question[locale], a: f.answer[locale] }));
  return (
    <>
      <PageHero title={s.name[locale]} lead={s.summary[locale]} />
      <Container className="grid gap-8 py-12 md:grid-cols-2">
        <div>
          <p className="text-lg">{s.body[locale]}</p>
          <p className="mt-4"><strong>{t("common.turnaround")}:</strong> {s.turnaround[locale]}</p>
          <div className="mt-6"><Button href="/contact">{t("nav.contact")}</Button></div>
        </div>
        <div className="rounded-card border border-line bg-card p-6">
          <h2 className="text-xl font-bold">{t("common.included")}</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">{s.included[locale].map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </Container>
      <Container><h2 className="mb-4 text-2xl font-bold">{t("home.questions")}</h2><FaqList items={faq} /></Container>
      <JsonLd data={serviceSchema(s, locale, locations.filter((l) => l.services.includes(s.slug)).map((l) => l.city))} />
      <JsonLd data={faqPage(faq)} />
      <JsonLd data={breadcrumbs(locale, [{ name: t("common.home"), path: "/" }, { name: t("nav.services"), path: "/services" }, { name: s.name[locale], path: `/services/${slug}` }])} />
    </>
  );
}
