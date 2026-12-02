"use client";

import { useState, type FormEvent } from "react";
import { catalog } from "@/lib/catalog";

const fieldClass = "mt-2 h-11 w-full rounded-lg border border-[#333338] bg-[#09090B] px-4 text-sm outline-none placeholder:text-[#5F5F66] focus:border-[#5A5A62]";
const labelClass = "block text-xs font-medium text-[#C9C9CE]";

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
      setMessage("Thanks. Your idea is saved, and we’ll use it to help decide what Drydock builds next.");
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
        Which area is closest?
        <select name="branch" required defaultValue="Other / not sure" className={fieldClass}>
          <option value="Other / not sure">Other / not sure</option>
          {catalog.map((vertical) => <option key={vertical.id} value={vertical.name}>{vertical.name}</option>)}
        </select>
      </label>

      <label className={labelClass}>
        What problem would you like solved?
        <textarea
          name="problem"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          placeholder="Describe the repetitive or expensive work, how you handle it today, and what makes it painful."
          className="mt-2 w-full resize-y rounded-lg border border-[#333338] bg-[#09090B] px-4 py-3 text-sm leading-6 outline-none placeholder:text-[#5F5F66] focus:border-[#5A5A62]"
        />
      </label>

      <label className={labelClass}>
        What would you realistically pay for a solution?
        <input
          name="willingnessToPay"
          required
          maxLength={100}
          placeholder="For example: $50/month or $300 once"
          className={fieldClass}
        />
        <span className="mt-2 block font-normal leading-5 text-[#77777F]">
          A rough amount or range is fine. Tell us whether you mean per month or one-time.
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
        Anything else we should know? <span className="font-normal text-[#77777F]">(optional)</span>
        <textarea
          name="details"
          maxLength={2000}
          rows={3}
          placeholder="How often does this happen? What tools do you use now?"
          className="mt-2 w-full resize-y rounded-lg border border-[#333338] bg-[#09090B] px-4 py-3 text-sm leading-6 outline-none placeholder:text-[#5F5F66] focus:border-[#5A5A62]"
        />
      </label>

      <p className="text-xs leading-5 text-[#8E8E93]">
        We store this request in Supabase so we can evaluate the idea and contact you about it. Please don’t include customer records, payment credentials, or confidential business data.
      </p>

      {message && (
        <p role={error ? "alert" : "status"} aria-live="polite" className={`rounded-lg border p-4 text-sm leading-6 ${error ? "border-red-900/70 text-red-300" : "border-[#10B981]/30 text-[#A7F3D0]"}`}>
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="h-12 rounded-lg bg-[#FAFAFA] px-5 text-sm font-semibold text-[#09090B] transition hover:bg-white disabled:cursor-wait disabled:opacity-60 sm:w-fit"
      >
        {submitting ? "Sending request..." : "Send problem request"}
      </button>
    </form>
  );
}
