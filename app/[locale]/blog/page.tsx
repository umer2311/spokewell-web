import { posts } from "@/content/posts";
import { readLocale } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/lib/pages";
import { Container, LinkCard, PageHero } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[locale]/blog">) {
  const locale = await readLocale(params);
  return pageMeta("/blog", locale, pages.blog.title[locale], pages.blog.description[locale]);
}

export default async function Blog({ params }: PageProps<"/[locale]/blog">) {
  const locale = await readLocale(params);
  return (
    <>
      <PageHero title={pages.blog.title[locale]} lead={pages.blog.description[locale]} />
      <Container className="py-12"><ul className="grid gap-4 md:grid-cols-2">{posts.map((p) => <LinkCard key={p.slug} href={`/blog/${p.slug}`} title={p.title[locale]} text={p.summary[locale]} />)}</ul></Container>
    </>
  );
}
