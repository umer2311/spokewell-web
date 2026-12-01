import { locations } from "@/content/locations";
import { readLocale } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/lib/pages";
import { Container, LinkCard, PageHero } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[locale]/locations">) {
  const locale = await readLocale(params);
  return pageMeta("/locations", locale, pages.locations.title[locale], pages.locations.description[locale]);
}

export default async function Locations({ params }: PageProps<"/[locale]/locations">) {
  const locale = await readLocale(params);
  return (
    <>
      <PageHero title={pages.locations.title[locale]} lead={pages.locations.description[locale]} />
      <Container className="py-12"><ul className="grid gap-4 md:grid-cols-3">{locations.map((l) => <LinkCard key={l.slug} href={`/locations/${l.slug}`} title={l.name} text={`${l.area[locale]}. ${l.summary[locale]}`} />)}</ul></Container>
    </>
  );
}
