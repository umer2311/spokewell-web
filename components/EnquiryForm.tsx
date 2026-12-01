"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { submitEnquiry } from "@/app/actions";
import type { FormState, Kind } from "@/lib/forms";

export function EnquiryForm({ kind }: { kind: Kind }) {
  const t = useTranslations("form");
  const [state, action, pending] = useActionState(submitEnquiry.bind(null, kind), { status: "idle" } as FormState);
  const field = (name: string, label: "name" | "email" | "company" | "bikes" | "message", type = "text") => {
    const invalid = state.fields?.includes(name);
    const props = { id: name, name, required: true, defaultValue: state.values?.[name], "aria-invalid": invalid || undefined, "aria-describedby": invalid ? `${name}-error` : undefined, className: "mt-1 w-full rounded-xl border border-line bg-card p-3 aria-[invalid]:border-red-600" };
    return (
      <div>
        <label htmlFor={name} className="font-semibold">{t(label)} *</label>
        {type === "area" ? <textarea {...props} rows={5} /> : <input {...props} type={type} min={type === "number" ? 1 : undefined} />}
        {invalid && <p id={`${name}-error`} className="mt-1 text-sm text-red-700">{t("invalid")}</p>}
      </div>
    );
  };
  if (state.status === "success") return <p role="status" className="max-w-xl rounded-card bg-accent p-6 font-semibold">{t("success")}</p>;
  const problem = { invalid: "error", error: "error", rate: "rate", unavailable: "unavailable" } as const;
  return (
    <form action={action} className="max-w-xl space-y-4" noValidate>
      <p className="text-sm text-muted">{t("required")}</p>
      {state.status !== "idle" && <p role="alert" className="rounded-xl border border-red-600 p-3">{t(problem[state.status])}</p>}
      {field("name", "name")}
      {field("email", "email", "email")}
      {kind === "quote" && <>{field("company", "company")}{field("bikes", "bikes", "number")}</>}
      {field("message", "message", "area")}
      <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button disabled={pending} className="min-h-11 rounded-full bg-brand px-6 py-2.5 font-semibold text-white hover:bg-brand-dark disabled:opacity-60">{pending ? t("sending") : t("send")}</button>
    </form>
  );
}
