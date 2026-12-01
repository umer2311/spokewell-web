"use server";

import { headers } from "next/headers";
import { allow, schemas, type FormState, type Kind } from "@/lib/forms";
import { deliver } from "@/lib/mail";

export async function submitEnquiry(kind: Kind, _previous: FormState, form: FormData): Promise<FormState> {
  const values = Object.fromEntries([...form.entries()].filter(([k, v]) => typeof v === "string" && !k.startsWith("$"))) as Record<string, string>;
  // Honeypot: people never see this field. Bots that fill it get no signal.
  if (values.website) return { status: "success" };
  if (!(kind in schemas)) return { status: "error" };
  const parsed = schemas[kind].safeParse(values);
  if (!parsed.success) return { status: "invalid", values, fields: parsed.error.issues.map((i) => String(i.path[0])) };
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "local";
  if (!allow(`${kind}:${ip}`)) return { status: "rate", values };
  try {
    return (await deliver(kind, parsed.data)) === "sent" ? { status: "success" } : { status: "unavailable", values };
  } catch (error) {
    console.error("Enquiry delivery failed", error instanceof Error ? error.message : error);
    return { status: "error", values };
  }
}
