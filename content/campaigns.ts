import type { Campaign } from "./types.ts";

/** Seasonal landing pages. Add an entry and the page, sitemap and metadata follow. */
export const campaigns: Campaign[] = [
  {
    slug: "winter-ready",
    title: { en: "Winter ready check", es: "Revisión de invierno" },
    lead: { en: "Get brakes, lights and tyres checked before the wet months.", es: "Revisa frenos, luces y neumáticos antes de los meses de lluvia." },
    points: { en: ["Brake pads and cables", "Lights and reflectors", "Tyre wear and pressure"], es: ["Pastillas y cables de freno", "Luces y reflectantes", "Desgaste y presión de neumáticos"] },
    cta: { en: "Book the check", es: "Reservar la revisión" },
    endsOn: "2027-02-28",
  },
];
