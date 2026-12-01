import { site } from "@/content/site";
import { services } from "@/content/services";
import { locations } from "@/content/locations";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const text = [
    `# ${site.name} (fictional demonstration company)`, "", site.description.en, "",
    "## Services", ...services.map((s) => `- [${s.name.en}](${absolute(`/services/${s.slug}`, "en")}): ${s.summary.en}`), "",
    "## Workshops", ...locations.map((l) => `- [${l.name}](${absolute(`/locations/${l.slug}`, "en")}): ${l.summary.en}`),
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
