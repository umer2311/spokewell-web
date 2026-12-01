import { expect, test } from "@playwright/test";

const sizes = { phone: { width: 390, height: 844 }, tablet: { width: 768, height: 1024 }, desktop: { width: 1280, height: 900 } };

for (const [name, viewport] of Object.entries(sizes)) {
  for (const path of ["/", "/services/workshop-repair", "/contact", "/campaigns/winter-ready"]) {
    test(`visual ${name} ${path}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto(path, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`${name}${path.replaceAll("/", "_")}.png`, { fullPage: true, animations: "disabled", maxDiffPixelRatio: 0.002 });
    });
  }
}
