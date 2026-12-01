import { expect, test } from "@playwright/test";

/** Weight limits per page, first visit, compressed. A heavier page is blocked. */
const limits = { script: 220_000, total: 450_000 };

for (const path of ["/", "/contact", "/services/workshop-repair", "/es"]) {
  test(`speed budget and phone layout ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const done: Promise<{ type: string; size: number }>[] = [];
    page.on("requestfinished", (r) => done.push(r.sizes().then((s) => ({ type: r.resourceType(), size: s.responseBodySize }))));
    await page.goto(path, { waitUntil: "networkidle" });
    const all = await Promise.all(done);
    const sum = (type?: string) => all.filter((x) => !type || x.type === type).reduce((n, x) => n + x.size, 0);
    console.log(`${path}: script ${sum("script")} B, total ${sum()} B`);
    expect(sum("script"), "JavaScript budget").toBeLessThan(limits.script);
    expect(sum(), "page weight budget").toBeLessThan(limits.total);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), "no sideways scroll").toBeLessThanOrEqual(390);
  });
}
