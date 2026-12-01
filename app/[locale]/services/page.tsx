import { services } from "@/content/services";
import { readLocale } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/lib/pages";
import { Container, Grid, Icon, LinkCard, PageHero } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">) {
  const locale = await readLocale(params);
  return pageMeta("/services", locale, pages.services.title[locale], pages.services.description[locale]);
}

export default async function Services({ params }: PageProps<"/[locale]/services">) {
  const locale = await readLocale(params);
  return (
    <>
      <PageHero title={pages.services.title[locale]} lead={pages.services.description[locale]} />
      <Container className="py-12"><Grid>{services.map((s) => <LinkCard key={s.slug} href={`/services/${s.slug}`} title={s.name[locale]} text={s.summary[locale]}><Icon name={s.icon} /></LinkCard>)}</Grid></Container>
    </>
  );
}
