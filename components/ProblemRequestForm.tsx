"use client";

import { useState, type FormEvent } from "react";
import { requestAreas } from "@/lib/automation-offers";

const fieldClass = "mt-2 h-11 w-full rounded-lg border border-line bg-surface px-4 text-sm text-ink outline-none placeholder:text-subtle focus:border-accent";
const labelClass = "block text-xs font-medium text-ink";

export default function ProblemRequestForm() {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");
    setError(false);

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      branch: String(data.get("branch") ?? ""),
      problem: String(data.get("problem") ?? ""),
      willingnessToPay: String(data.get("willingnessToPay") ?? ""),
      urgency: String(data.get("urgency") ?? ""),
      details: String(data.get("details") ?? ""),
      email: String(data.get("email") ?? ""),
    };

    try {
      const response = await fetch("/api/problem-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null) as { error?: string } | null;
      if (!response.ok) {
        throw new Error(result?.error || "We couldn't save your request. Please try again.");
      }

      form.reset();
      setMessage("Thanks. Your project inquiry has been saved. We’ll be in touch.");
    } catch (requestError) {
      setError(true);
      setMessage(requestError instanceof Error ? requestError.message : "We couldn't save your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={submitRequest} className="grid gap-5">
      <label className={labelClass}>
        Which area are you interested in?
        <select name="branch" required defaultValue="Other / not sure" className={fieldClass}>
          {requestAreas.map((area) => <option key={area.value} value={area.value}>{area.label}</option>)}
        </select>
      </label>

      <label className={labelClass}>
        What would you like to automate or connect?
        <textarea
          name="problem"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          placeholder="Describe the workflow, how you handle it today, and which tools are involved."
          className="mt-2 w-full resize-y rounded-lg border border-line bg-surface px-4 py-3 text-sm leading-6 text-ink outline-none placeholder:text-subtle focus:border-accent"
        />
      </label>

      <label className={labelClass}>
        Which offer are you interested in, and what budget should we consider?
        <input
          name="willingnessToPay"
          required
          maxLength={100}
          placeholder="For example: $850 for the lead qualifier"
          className={fieldClass}
        />
        <span className="mt-2 block font-normal leading-5 text-subtle">
          Agency offer prices are one-time USD setup fees. First-month API and AI usage is included; ongoing fees are quoted from actual usage.
        </span>
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          How soon do you need it?
          <select name="urgency" required defaultValue="" className={fieldClass}>
            <option value="" disabled>Select urgency</option>
            <option value="ASAP">As soon as possible</option>
            <option value="SOON">Within 1–3 months</option>
            <option value="EXPLORING">Just exploring</option>
          </select>
        </label>
        <label className={labelClass}>
          Email
          <input
            name="email"
            required
            type="email"
            maxLength={254}
            autoComplete="email"
            placeholder="you@company.com"
            className={fieldClass}
          />
        </label>
      </div>

      <label className={labelClass}>
        Anything else we should know? <span className="font-normal text-subtle">(optional)</span>
        <textarea
          name="details"
          maxLength={2000}
          rows={3}
          placeholder="How often does it happen? What would a good result look like?"
          className="mt-2 w-full resize-y rounded-lg border border-line bg-surface px-4 py-3 text-sm leading-6 text-ink outline-none placeholder:text-subtle focus:border-accent"
        />
      </label>

      <p className="text-xs leading-5 text-muted">
        We store this inquiry in Supabase so we can follow up. Please don’t include customer records, payment credentials, or confidential business data.
      </p>

      {message && (
        <p role={error ? "alert" : "status"} aria-live="polite" className={`rounded-lg border p-4 text-sm leading-6 ${error ? "theme-error" : "border-line bg-accent-soft text-accent"}`}>
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="h-12 rounded-lg bg-action px-5 text-sm font-semibold text-action-ink transition hover:bg-action-hover disabled:cursor-wait disabled:opacity-60 sm:w-fit"
      >
        {submitting ? "Sending inquiry..." : "Send project inquiry"}
      </button>
    </form>
  );
}
