import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { onlyContent, violations } from "../../scripts/guard.mjs";
import { toIssue, verifySlack } from "../../lib/slack";
import { allow, oneLine, schemas } from "../../lib/forms";

describe("agent guardrails", () => {
  it("lets a content request change content only", () => {
    expect(violations(["content/campaigns.ts", "messages/es.json"], "content")).toEqual([]);
    expect(violations(["components/ui.tsx"], "content")).toHaveLength(1);
  });
  it("never lets the agent change rules, pipelines or packages", () => {
    const files = [".github/workflows/ci.yml", "AGENTS.md", ".claude/skills/seo/SKILL.md", "package.json", "scripts/guard.mjs", ".env.local", "app/api/slack/route.ts"];
    expect(violations(files, "code")).toHaveLength(files.length);
  });
  it("tells content changes from code changes", () => {
    expect(onlyContent(["content/faqs.ts"])).toBe(true);
    expect(onlyContent(["content/faqs.ts", "app/globals.css"])).toBe(false);
  });
});

describe("Slack intake", () => {
  const secret = "test-only-secret", body = "text=hello", now = 1_800_000_000_000, ts = String(now / 1000);
  const good = `v0=${createHmac("sha256", secret).update(`v0:${ts}:${body}`).digest("hex")}`;
  it("accepts only a fresh, correctly signed request", () => {
    expect(verifySlack(body, ts, good, secret, now)).toBe(true);
    expect(verifySlack("text=changed", ts, good, secret, now)).toBe(false);
    expect(verifySlack(body, ts, good, secret, now + 600_000)).toBe(false);
    expect(verifySlack(body, null, good, secret, now)).toBe(false);
  });
  it("labels requests by type", () => {
    expect(toIssue("Add an FAQ about loan bikes", "U1").labels).toEqual(["agent", "content"]);
    expect(toIssue("code: make the header sticky", "U1").labels).toEqual(["agent", "code"]);
  });
});

describe("forms", () => {
  it("rejects bad input", () => {
    expect(schemas.contact.safeParse({ name: "A", email: "x", message: "short" }).success).toBe(false);
    expect(schemas.quote.safeParse({ name: "Ana Lee", email: "ana@example.com", message: "Twelve cargo bikes", company: "Acme", bikes: "0" }).success).toBe(false);
  });
  it("strips line breaks from header values", () => expect(oneLine("a\r\nBcc: x@example.com")).toBe("a Bcc: x@example.com"));
  it("limits repeated sends", () => {
    for (let i = 0; i < 5; i++) expect(allow("k", 1000)).toBe(true);
    expect(allow("k", 1000)).toBe(false);
    expect(allow("k", 1000 + 11 * 60_000)).toBe(true);
  });
});
