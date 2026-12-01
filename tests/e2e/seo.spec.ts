import { expect, test } from "@playwright/test";
import { allPaths } from "../../lib/paths";

const base = "http://localhost:3000";
const url = (path: string, locale: "en" | "es") => `${base}${locale === "es" ? "/es" : ""}${path === "/" ? "" : path}` || base;

for (const locale of ["en", "es"] as const) {
  for (const path of allPaths()) {
    test(`SEO ${locale} ${path}`, async ({ page }) => {
      const response = await page.goto(url(path, locale));
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
      expect((await page.title()).length).toBeGreaterThan(5);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{20,}/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url(path, locale));
      for (const [lang, target] of [["en", "en"], ["es", "es"], ["x-default", "en"]] as const) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute("href", url(path, target));
      }
      for (const block of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        expect(JSON.parse(block)["@type"]).toBeTruthy();
      }
    });
  }
}

test("sitemap lists every page in both languages", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const path of allPaths()) for (const locale of ["en", "es"] as const) expect(xml).toContain(`<loc>${url(path, locale)}</loc>`);
});

test("no internal link is broken", async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of allPaths()) for (const locale of ["en", "es"] as const) {
    await page.goto(url(path, locale));
    for (const href of await page.locator("a[href^='/']").evaluateAll((a) => a.map((x) => x.getAttribute("href")!))) links.add(href);
  }
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
});

test("publishes a crawler policy and llms.txt", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("OAI-SearchBot");
  expect(robots).toContain("Sitemap:");
  expect((await request.get("/llms.txt")).status()).toBe(200);
});
