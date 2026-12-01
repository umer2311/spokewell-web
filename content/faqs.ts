import type { Faq } from "./types.ts";

export const faqs: Faq[] = [
  { question: { en: "How do I book a repair?", es: "¿Cómo reservo una reparación?" }, answer: { en: "Send the contact form or call your nearest workshop.", es: "Usa el formulario de contacto o llama a tu taller más cercano." } },
  { question: { en: "Do you agree the price before working?", es: "¿Acordáis el precio antes de trabajar?" }, answer: { en: "Yes. We check the bike, send a quote and wait for your approval.", es: "Sí. Revisamos la bicicleta, enviamos presupuesto y esperamos tu aprobación." } },
  { question: { en: "Can you service cargo bikes?", es: "¿Revisáis bicicletas de carga?" }, answer: { en: "Yes, at Northport and through the mobile service.", es: "Sí, en Northport y con el servicio móvil." } },
  { question: { en: "Do you repair cargo bike brakes?", es: "¿Reparáis los frenos de bicicletas de carga?" }, answer: { en: "Yes, at Northport.", es: "Sí, en Northport." } },
  { question: { en: "Do you work with companies?", es: "¿Trabajáis con empresas?" }, answer: { en: "Yes. Fleet maintenance starts at five bikes.", es: "Sí. El mantenimiento de flotas empieza en cinco bicicletas." } },
  { question: { en: "Can I borrow a bike while mine is repaired?", es: "¿Puedo pedir una bicicleta prestada mientras reparan la mía?" }, answer: { en: "The Hillcrest workshop has loan bikes on request. Ask when you book.", es: "El taller de Hillcrest tiene bicicletas de préstamo si las pides. Pregunta al reservar." } },
];
