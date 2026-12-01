import { notFound } from "next/navigation";
import { campaigns } from "@/content/campaigns";
import { readLocale } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { Button, Container, PageHero } from "@/components/ui";

export const generateStaticParams = () => campaigns.map((c) => ({ slug: c.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/campaigns/[slug]">) {
  const locale = await readLocale(params);
  const { slug } = await params;
  const c = campaigns.find((x) => x.slug === slug);
  return c ? pageMeta(`/campaigns/${slug}`, locale, c.title[locale], c.lead[locale]) : {};
}

export default async function CampaignPage({ params }: PageProps<"/[locale]/campaigns/[slug]">) {
  const locale = await readLocale(params);
  const { slug } = await params;
  const c = campaigns.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <>
      <PageHero title={c.title[locale]} lead={c.lead[locale]} />
      <Container className="py-12">
        <ul className="grid gap-4 md:grid-cols-3">{c.points[locale].map((p) => <li key={p} className="rounded-card border border-line bg-card p-5 font-semibold">{p}</li>)}</ul>
        <div className="mt-8"><Button href="/contact" tone="accent">{c.cta[locale]}</Button></div>
      </Container>
    </>
  );
}
