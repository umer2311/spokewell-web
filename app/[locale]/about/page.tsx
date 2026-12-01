import { readLocale } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/lib/pages";
import { Container, PageHero } from "@/components/ui";
import type { Localized } from "@/content/types";

const steps: { title: Localized; text: Localized }[] = [
  { title: { en: "Check", es: "Revisar" }, text: { en: "We look over the whole bike, not only the fault you noticed.", es: "Revisamos toda la bicicleta, no solo el fallo que has visto." } },
  { title: { en: "Explain", es: "Explicar" }, text: { en: "You get a short list of what is needed now and what can wait.", es: "Recibes una lista breve de lo urgente y lo que puede esperar." } },
  { title: { en: "Agree", es: "Acordar" }, text: { en: "No work starts until you approve the price.", es: "No empezamos hasta que apruebas el precio." } },
  { title: { en: "Repair", es: "Reparar" }, text: { en: "We fix it, test it and write down what was done.", es: "Reparamos, probamos y anotamos lo realizado." } },
];

export async function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  const locale = await readLocale(params);
  return pageMeta("/about", locale, pages.about.title[locale], pages.about.description[locale]);
}

export default async function About({ params }: PageProps<"/[locale]/about">) {
  const locale = await readLocale(params);
  return (
    <>
      <PageHero title={pages.about.title[locale]} lead={pages.about.description[locale]} />
      <Container className="py-12"><ol className="grid gap-4 md:grid-cols-4">{steps.map((s, i) => <li key={s.title.en} className="rounded-card border border-line bg-card p-5"><span className="font-display text-3xl font-bold text-brand">{i + 1}</span><h2 className="mt-2 text-xl font-bold">{s.title[locale]}</h2><p className="mt-1 text-muted">{s.text[locale]}</p></li>)}</ol></Container>
    </>
  );
}
