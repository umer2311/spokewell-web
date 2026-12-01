import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { posts } from "@/content/posts";
import { readLocale } from "@/lib/page";
import { absolute, pageMeta } from "@/lib/seo";
import { Container, JsonLd, PageHero } from "@/components/ui";
import { site } from "@/content/site";

export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const locale = await readLocale(params);
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? pageMeta(`/blog/${slug}`, locale, p.title[locale], p.summary[locale]) : {};
}

export default async function Post({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const locale = await readLocale(params);
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const t = await getTranslations("common");
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(p.date));
  return (
    <article>
      <PageHero title={p.title[locale]} lead={p.summary[locale]}><p className="mt-3 text-sm text-muted">{t("published")} <time dateTime={p.date}>{date}</time></p></PageHero>
      <Container className="py-12"><div className="max-w-2xl space-y-4 text-lg">{p.body[locale].map((x) => <p key={x}>{x}</p>)}</div></Container>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title[locale], datePublished: p.date, url: absolute(`/blog/${slug}`, locale), author: { "@type": "Organization", name: site.name } }} />
    </article>
  );
}
