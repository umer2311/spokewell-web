import { createHmac, timingSafeEqual } from "node:crypto";

/** Verifies that a request really comes from Slack and is recent. */
export function verifySlack(body: string, timestamp: string | null, signature: string | null, secret: string, now = Date.now()) {
  if (!timestamp || !signature || Math.abs(now / 1000 - Number(timestamp)) > 300) return false;
  const expected = Buffer.from(`v0=${createHmac("sha256", secret).update(`v0:${timestamp}:${body}`).digest("hex")}`);
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** "code: ..." asks for a code change. Everything else is a content request. */
export function toIssue(text: string, userId: string) {
  const isCode = /^code:\s*/i.test(text);
  const request = text.replace(/^code:\s*/i, "").trim().slice(0, 4000);
  return {
    title: request.split("\n")[0]!.slice(0, 80),
    body: `${request}\n\n---\nRequested in Slack by ${userId}.`,
    labels: ["agent", isCode ? "code" : "content"],
  };
}
