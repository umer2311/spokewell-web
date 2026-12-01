import { faqs } from "@/content/faqs";
import { readLocale } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/lib/pages";
import { faqPage } from "@/lib/schema";
import { Container, FaqList, JsonLd, PageHero } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[locale]/faq">) {
  const locale = await readLocale(params);
  return pageMeta("/faq", locale, pages.faq.title[locale], pages.faq.description[locale]);
}

export default async function FaqPage({ params }: PageProps<"/[locale]/faq">) {
  const locale = await readLocale(params);
  const items = faqs.map((f) => ({ q: f.question[locale], a: f.answer[locale] }));
  return (
    <>
      <PageHero title={pages.faq.title[locale]} lead={pages.faq.description[locale]} />
      <Container className="py-12"><FaqList items={items} /></Container>
      <JsonLd data={faqPage(items)} />
    </>
  );
}
