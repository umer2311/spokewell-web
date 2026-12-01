import type { Localized } from "../content/types";

/** Titles and descriptions for fixed pages. */
export const pages: Record<"home" | "services" | "locations" | "blog" | "faq" | "about" | "contact" | "quote", { title: Localized; description: Localized }> = {
  home: { title: { en: "Bicycle repair and fleet service", es: "Reparación de bicicletas y servicio de flotas" }, description: { en: "Workshop repairs, mobile servicing and fleet maintenance for riders and delivery teams.", es: "Reparaciones en taller, servicio móvil y mantenimiento de flotas para ciclistas y repartidores." } },
  services: { title: { en: "Services", es: "Servicios" }, description: { en: "Repairs, mobile servicing, fleet maintenance and e-bike diagnostics.", es: "Reparaciones, servicio móvil, mantenimiento de flotas y diagnóstico eléctrico." } },
  locations: { title: { en: "Workshops", es: "Talleres" }, description: { en: "Find a Spokewell workshop: addresses, hours and services.", es: "Encuentra un taller Spokewell: direcciones, horarios y servicios." } },
  blog: { title: { en: "Journal", es: "Diario" }, description: { en: "Practical advice on looking after bikes and fleets.", es: "Consejos prácticos para cuidar bicicletas y flotas." } },
  faq: { title: { en: "Questions and answers", es: "Preguntas y respuestas" }, description: { en: "Short answers about booking, prices and fleet service.", es: "Respuestas breves sobre reservas, precios y flotas." } },
  about: { title: { en: "About Spokewell", es: "Sobre Spokewell" }, description: { en: "How we work: check, explain, agree, repair.", es: "Cómo trabajamos: revisar, explicar, acordar y reparar." } },
  contact: { title: { en: "Contact us", es: "Contacta con nosotros" }, description: { en: "Ask about a repair or booking.", es: "Pregunta por una reparación o una reserva." } },
  quote: { title: { en: "Fleet quote", es: "Presupuesto para flotas" }, description: { en: "Tell us about your fleet and get a maintenance plan.", es: "Cuéntanos tu flota y recibe un plan de mantenimiento." } },
};
