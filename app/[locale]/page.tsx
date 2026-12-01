import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { services } from "@/content/services";
import { locations } from "@/content/locations";
import { posts } from "@/content/posts";
import { faqs } from "@/content/faqs";
import { readLocale } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/lib/pages";
import { Button, Container, FaqList, Grid, Icon, LinkCard, Section } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const locale = await readLocale(params);
  return pageMeta("/", locale, pages.home.title[locale], pages.home.description[locale]);
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const locale = await readLocale(params);
  const t = await getTranslations("home");
  const nav = await getTranslations("nav");
  return (
    <>
      <div className="bg-brand text-white">
        <Container className="grid items-center gap-8 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="font-semibold uppercase tracking-widest text-accent">{t("eyebrow")}</p>
            <h1 className="mt-3 text-4xl font-bold md:text-6xl">{t("title")}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/85">{t("lead")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/quote" tone="accent">{nav("quote")}</Button>
              <Button href="/locations" tone="ghost">{t("locations")}</Button>
            </div>
          </div>
          <Image src="/art/bike.svg" alt="" width={560} height={360} priority unoptimized className="h-auto w-full" />
        </Container>
      </div>
      <Section title={t("services")}>
        <Grid>{services.map((s) => <LinkCard key={s.slug} href={`/services/${s.slug}`} title={s.name[locale]} text={s.summary[locale]}><Icon name={s.icon} /></LinkCard>)}</Grid>
      </Section>
      <Section title={t("locations")}>
        <ul className="grid gap-4 md:grid-cols-3">{locations.map((l) => <LinkCard key={l.slug} href={`/locations/${l.slug}`} title={l.name} text={l.summary[locale]} />)}</ul>
      </Section>
      <Section title={t("journal")}>
        <ul className="grid gap-4 md:grid-cols-2">{posts.map((p) => <LinkCard key={p.slug} href={`/blog/${p.slug}`} title={p.title[locale]} text={p.summary[locale]} />)}</ul>
      </Section>
      <Section title={t("questions")}>
        <FaqList items={faqs.slice(0, 3).map((f) => ({ q: f.question[locale], a: f.answer[locale] }))} />
      </Section>
      <Container>
        <div className="flex flex-col items-start gap-4 rounded-card bg-accent p-8 md:flex-row md:items-center md:justify-between">
          <div><h2 className="text-2xl font-bold">{t("ctaTitle")}</h2><p className="mt-1">{t("ctaText")}</p></div>
          <Button href="/quote">{nav("quote")}</Button>
        </div>
      </Container>
    </>
  );
}
