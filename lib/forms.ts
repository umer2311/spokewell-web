import { z } from "zod";

const base = {
  name: z.string().trim().min(2).max(80),
  email: z.email().max(120),
  message: z.string().trim().min(10).max(2000),
};

export const schemas = {
  contact: z.object(base),
  quote: z.object({ ...base, company: z.string().trim().min(2).max(120), bikes: z.coerce.number().int().min(1).max(5000) }),
};
export type Kind = keyof typeof schemas;
export type FormState = { status: "idle" | "success" | "invalid" | "rate" | "unavailable" | "error"; fields?: string[]; values?: Record<string, string> };

/** Strips line breaks so user input cannot add mail headers. */
export const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

const hits = new Map<string, number[]>();
/** Best-effort limit per server instance. A shared store is needed for a hard limit. */
export function allow(key: string, now = Date.now(), max = 5, windowMs = 10 * 60_000) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) return false;
  recent.push(now);
  hits.set(key, recent);
  return true;
}
