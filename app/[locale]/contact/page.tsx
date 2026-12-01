import { readLocale } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/lib/pages";
import { Container, PageHero } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">) {
  const locale = await readLocale(params);
  return pageMeta("/contact", locale, pages.contact.title[locale], pages.contact.description[locale]);
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = await readLocale(params);
  return (
    <>
      <PageHero title={pages.contact.title[locale]} lead={pages.contact.description[locale]} />
      <Container className="py-12"><EnquiryForm kind="contact" /></Container>
    </>
  );
}
