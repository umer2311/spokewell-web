import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { readLocale } from "@/lib/page";
import { baseUrl, indexable } from "@/lib/seo";
import { organization } from "@/lib/schema";
import { site } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/ui";
import "../globals.css";

const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
const head = Space_Grotesk({ subsets: ["latin"], variable: "--font-head" });

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: site.name, template: `%s | ${site.name}` },
  robots: indexable ? undefined : { index: false, follow: false },
};

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = await readLocale(params);
  const t = await getTranslations("nav");
  return (
    <html lang={locale} className={`${body.variable} ${head.variable}`}>
      <body className="font-sans antialiased">
        <NextIntlClientProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-accent focus:p-3">{t("skip")}</a>
          <Header />
          <main id="main">{children}</main>
          <Footer locale={locale} />
        </NextIntlClientProvider>
        <JsonLd data={organization(locale)} />
      </body>
    </html>
  );
}
