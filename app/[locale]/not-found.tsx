import { useTranslations } from "next-intl";
import { Button, Container } from "@/components/ui";

export default function NotFound() {
  const t = useTranslations("notFound");
  return <Container className="py-24"><h1 className="mb-6 text-4xl font-bold">{t("title")}</h1><Button href="/">{t("back")}</Button></Container>;
}
