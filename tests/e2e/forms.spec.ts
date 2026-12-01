import { expect, test } from "@playwright/test";

test("contact form shows what is wrong", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toBeVisible();
  await expect(page.getByLabel("Email *")).toHaveAttribute("aria-invalid", "true");
});

test("quote form accepts a complete enquiry", async ({ page }) => {
  await page.goto("/es/quote");
  await page.getByLabel("Nombre *").fill("Persona de Prueba");
  await page.getByLabel("Correo *").fill("test@example.com");
  await page.getByLabel("Empresa *").fill("Empresa de Prueba");
  await page.getByLabel("Número de bicicletas *").fill("12");
  await page.getByLabel("Mensaje *").fill("Doce bicicletas de reparto para revisar.");
  await page.getByRole("button", { name: "Enviar mensaje" }).click();
  await expect(page.getByRole("status")).toContainText("Gracias");
});

test("Slack intake refuses unsigned requests", async ({ request }) => {
  const response = await request.post("/api/slack", { form: { text: "change something please", user_id: "U0" } });
  expect([401, 503]).toContain(response.status());
});
