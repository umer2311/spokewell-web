import { readLocale } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/lib/pages";
import { Container, PageHero } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/quote">) {
  const locale = await readLocale(params);
  return pageMeta("/quote", locale, pages.quote.title[locale], pages.quote.description[locale]);
}

export default async function QuotePage({ params }: PageProps<"/[locale]/quote">) {
  const locale = await readLocale(params);
  return (
    <>
      <PageHero title={pages.quote.title[locale]} lead={pages.quote.description[locale]} />
      <Container className="py-12"><EnquiryForm kind="quote" /></Container>
    </>
  );
}
