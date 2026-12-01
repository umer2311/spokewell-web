import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import es from "../../messages/es.json";
import { services } from "../../content/services";
import { locations } from "../../content/locations";
import { posts } from "../../content/posts";
import { faqs } from "../../content/faqs";
import { campaigns } from "../../content/campaigns";
import { allPaths } from "../../lib/paths";
import { convert, render } from "../../scripts/migrate";

const keys = (o: object, p = ""): string[] => Object.entries(o).flatMap(([k, v]) => (typeof v === "object" ? keys(v, `${p}${k}.`) : [`${p}${k}`]));

function walk(value: unknown, path: string, found: string[]) {
  if (typeof value === "string") { if (!value.trim()) found.push(path); }
  else if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    if ("en" in o !== "es" in o) found.push(`${path} is missing a language`);
    if (Array.isArray(o.en) && Array.isArray(o.es) && o.en.length !== o.es.length) found.push(`${path} lists differ`);
    for (const [k, v] of Object.entries(o)) walk(v, `${path}.${k}`, found);
  }
}

describe("content", () => {
  it("has the same interface labels in both languages", () => expect(keys(es)).toEqual(keys(en)));
  it("has no empty or one-language text", () => {
    const found: string[] = [];
    walk({ services, locations, posts, faqs, campaigns }, "content", found);
    expect(found).toEqual([]);
  });
  it("has unique page addresses", () => expect(new Set(allPaths()).size).toBe(allPaths().length));
  it("only lists services that exist", () => {
    for (const l of locations) for (const s of l.services) expect(services.map((x) => x.slug)).toContain(s);
  });
  it("keeps titles and summaries short enough for search results", () => {
    for (const item of [...services.map((s) => [s.name, s.summary]), ...posts.map((p) => [p.title, p.summary]), ...campaigns.map((c) => [c.title, c.lead])]) {
      for (const locale of ["en", "es"] as const) {
        expect(item[0]![locale].length).toBeLessThanOrEqual(60);
        expect(item[1]![locale].length).toBeLessThanOrEqual(155);
      }
    }
  });
  it("matches the migrated export record for record", () => {
    const raw = JSON.parse(readFileSync("data/cms-export.json", "utf8")).posts;
    expect(readFileSync("content/posts.ts", "utf8")).toBe(render(convert(raw)));
  });
});
