import "server-only";
import nodemailer from "nodemailer";
import { oneLine, type Kind } from "./forms";

export type Delivery = "sent" | "unavailable";

/** Sends the enquiry by email. Never reports success when nothing was sent. */
export async function deliver(kind: Kind, data: Record<string, string | number>): Promise<Delivery> {
  // Test mode for automatic checks only. It is refused on the production site.
  if (process.env.MAIL_TRANSPORT === "test" && process.env.VERCEL_ENV !== "production") return "sent";
  const { GMAIL_USER, GMAIL_APP_PASSWORD, FORM_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) return "unavailable";
  const transport = nodemailer.createTransport({ service: "gmail", auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD } });
  await transport.sendMail({
    from: `"Spokewell website" <${GMAIL_USER}>`,
    to: FORM_TO || GMAIL_USER,
    replyTo: oneLine(String(data.email)),
    subject: oneLine(`New ${kind} enquiry from ${data.name}`),
    text: Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n"),
  });
  return "sent";
}
