import type { Service } from "./types.ts";

export const services: Service[] = [
  {
    slug: "workshop-repair", icon: "wrench",
    name: { en: "Workshop repair", es: "Reparación en taller" },
    summary: { en: "Brakes, gears, wheels and full services, with a price agreed first.", es: "Frenos, cambios, ruedas y revisiones completas, con precio acordado antes." },
    body: { en: "We check the whole bike, explain what needs doing and wait for your go-ahead before we start.", es: "Revisamos toda la bicicleta, te explicamos qué hace falta y esperamos tu aprobación antes de empezar." },
    included: { en: ["Safety check", "Brake and gear adjustment", "Wheel truing", "Written summary"], es: ["Revisión de seguridad", "Ajuste de frenos y cambios", "Centrado de ruedas", "Resumen por escrito"] },
    turnaround: { en: "One to two working days", es: "De uno a dos días laborables" },
    faqs: [{ question: { en: "Do I need to book?", es: "¿Necesito cita?" }, answer: { en: "Booking is best. Small fixes are often possible while you wait.", es: "Es mejor reservar. Los arreglos pequeños suelen hacerse en el momento." } }],
  },
  {
    slug: "mobile-service", icon: "van",
    name: { en: "Mobile service", es: "Servicio móvil" },
    summary: { en: "A mechanic comes to your home or office with a stocked van.", es: "Un mecánico va a tu casa u oficina con una furgoneta equipada." },
    body: { en: "Most routine work can be done on site. Larger jobs go to the nearest workshop and come back to you.", es: "La mayoría de los trabajos habituales se hacen en el sitio. Los mayores van al taller más cercano y vuelven a ti." },
    included: { en: ["On-site service", "Common spare parts", "Collection if needed"], es: ["Servicio a domicilio", "Recambios habituales", "Recogida si hace falta"] },
    turnaround: { en: "Same week in our service areas", es: "En la misma semana en nuestras zonas" },
    faqs: [{ question: { en: "How much space do you need?", es: "¿Cuánto espacio necesitáis?" }, answer: { en: "About the size of one parking space.", es: "Aproximadamente una plaza de aparcamiento." } }],
  },
  {
    slug: "fleet-maintenance", icon: "fleet",
    name: { en: "Fleet maintenance", es: "Mantenimiento de flotas" },
    summary: { en: "Planned servicing for delivery and company bikes, with a record per bike.", es: "Mantenimiento planificado para bicicletas de reparto y de empresa, con historial por bicicleta." },
    body: { en: "We agree a schedule around your shifts and report what was done on every bike.", es: "Acordamos un calendario según tus turnos e informamos de lo hecho en cada bicicleta." },
    included: { en: ["Service schedule", "Record per bike", "Priority repairs", "Monthly report"], es: ["Calendario de servicio", "Historial por bicicleta", "Reparaciones prioritarias", "Informe mensual"] },
    turnaround: { en: "Priority jobs within one working day", es: "Trabajos prioritarios en un día laborable" },
    faqs: [{ question: { en: "What is the smallest fleet?", es: "¿Cuál es la flota mínima?" }, answer: { en: "Five bikes.", es: "Cinco bicicletas." } }],
  },
  {
    slug: "e-bike-diagnostics", icon: "bolt",
    name: { en: "E-bike diagnostics", es: "Diagnóstico de bicicletas eléctricas" },
    summary: { en: "Fault finding for motors, batteries, displays and wiring.", es: "Búsqueda de averías en motores, baterías, pantallas y cableado." },
    body: { en: "We run diagnostics, tell you what is wrong in plain words and quote before replacing parts.", es: "Hacemos el diagnóstico, te explicamos el fallo con claridad y damos presupuesto antes de cambiar piezas." },
    included: { en: ["Diagnostic run", "Battery health check", "Wiring inspection"], es: ["Diagnóstico", "Estado de la batería", "Inspección del cableado"] },
    turnaround: { en: "Two working days", es: "Dos días laborables" },
    faqs: [{ question: { en: "Can you fix any e-bike?", es: "¿Reparáis cualquier bicicleta eléctrica?" }, answer: { en: "Most. Send us the make and model and we confirm first.", es: "La mayoría. Envíanos marca y modelo y lo confirmamos antes." } }],
  },
];
