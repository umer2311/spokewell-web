import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-6xl px-5 ${className}`}>{children}</div>
);

export function Button({ href, children, tone = "primary" }: { href: string; children: ReactNode; tone?: "primary" | "accent" | "ghost" }) {
  const tones = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    accent: "bg-accent text-ink hover:brightness-95",
    ghost: "border border-line bg-card text-ink hover:border-brand",
  };
  return <Link href={href} className={`inline-flex min-h-11 items-center rounded-full px-5 py-2.5 font-semibold transition ${tones[tone]}`}>{children}</Link>;
}

export const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="py-12 md:py-16">
    <Container>
      <h2 className="mb-6 text-2xl font-bold md:text-3xl">{title}</h2>
      {children}
    </Container>
  </section>
);

export const PageHero = ({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) => (
  <header className="border-b border-line bg-card py-12 md:py-16">
    <Container>
      <h1 className="max-w-3xl text-4xl font-bold md:text-5xl">{title}</h1>
      {lead && <p className="mt-4 max-w-2xl text-lg text-muted">{lead}</p>}
      {children}
    </Container>
  </header>
);

export const Grid = ({ children }: { children: ReactNode }) => <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{children}</ul>;

export const LinkCard = ({ href, title, text, children }: { href: string; title: string; text: string; children?: ReactNode }) => (
  <li className="relative flex flex-col gap-2 rounded-card border border-line bg-card p-5 transition hover:border-brand">
    {children}
    <h3 className="text-lg font-bold"><Link href={href} className="after:absolute after:inset-0">{title}</Link></h3>
    <p className="text-muted">{text}</p>
  </li>
);

export const FaqList = ({ items }: { items: { q: string; a: string }[] }) => (
  <div className="max-w-3xl divide-y divide-line rounded-card border border-line bg-card">
    {items.map((f) => (
      <details key={f.q} className="p-5">
        <summary className="cursor-pointer font-semibold">{f.q}</summary>
        <p className="mt-2 text-muted">{f.a}</p>
      </details>
    ))}
  </div>
);

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);

const paths = {
  wrench: "M21 7a5 5 0 0 1-6.7 4.7L7 19a2 2 0 1 1-3-3l7.3-7.3A5 5 0 0 1 17.5 2L14 5.5 15 9l3.5 1L22 6.5c-.2.2-.6.3-1 .5Z",
  van: "M2 6h12v10H2zM14 9h4l3 3v4h-7M6 19a2 2 0 1 0 0-.1M17 19a2 2 0 1 0 0-.1",
  fleet: "M5 17a3 3 0 1 0 0-.1M19 17a3 3 0 1 0 0-.1M5 17l4-8h6l4 8M9 9l3 8h-7M13 6h3",
  bolt: "M13 2 4 14h7l-1 8 9-12h-7z",
};
export const Icon = ({ name }: { name: keyof typeof paths }) => (
  <span className="grid size-11 place-items-center rounded-xl bg-accent">
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
  </span>
);
