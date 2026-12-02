"use client";

import { useState } from "react";

export type AdminAccessRequest = {
  admin_id: number;
  email: string;
  reference: string;
  plan: string;
  amount: number;
  status: string;
  key_code: string | null;
  created_at: string;
};

export default function AdminAccessRequests({ initialRequests }: { initialRequests: AdminAccessRequest[] }) {
  const [requests, setRequests] = useState(initialRequests);
  const [issuingId, setIssuingId] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function issueKey(requestId: number) {
    if (!window.confirm("Confirm that the transfer has cleared before issuing this access key.")) return;

    setIssuingId(requestId);
    setError("");
    try {
      const response = await fetch("/api/admin/issue-access-key", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId, confirmedPaid: true }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok || typeof result.keyCode !== "string") {
        throw new Error(result?.error || "Unable to issue the access key.");
      }

      setRequests((current) => current.map((request) => (
        request.admin_id === requestId
          ? { ...request, status: "KEY_ISSUED", key_code: result.keyCode }
          : request
      )));
    } catch (issueError) {
      setError(issueError instanceof Error ? issueError.message : "Unable to issue the access key.");
    } finally {
      setIssuingId(null);
    }
  }

  return (
    <div className="mt-4 grid gap-3">
      {error && <p role="alert" className="rounded-lg border border-red-500/30 bg-red-950/20 p-3 text-sm text-red-300">{error}</p>}
      {requests.length === 0 && (
        <div className="rounded-xl border border-[#222226] bg-[#111113] p-6 text-sm text-[#8E8E93]">
          No payment reports yet.
        </div>
      )}
      {requests.map((request) => (
        <article key={request.admin_id} className="rounded-xl border border-[#222226] bg-[#111113] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[10px] text-[#10B981]">{request.status} {"//"} ${request.amount}</p>
            <p className="font-mono text-[9px] text-[#8E8E93]">{new Date(request.created_at).toLocaleString()}</p>
          </div>
          <div className="mt-4 grid gap-2 text-xs text-[#B3B3B8] sm:grid-cols-2">
            <p>Buyer: {request.email}</p>
            <p>Plan: {request.plan}</p>
            <p className="sm:col-span-2">Transfer reference: {request.reference}</p>
          </div>
          {request.key_code ? (
            <p className="mt-4 rounded-lg border border-[#10B981]/30 bg-[#09090B] p-3 font-mono text-sm text-[#10B981]">
              Access key for manual delivery: {request.key_code}
            </p>
          ) : request.status === "PAYMENT_REPORTED" ? (
            <button
              type="button"
              onClick={() => issueKey(request.admin_id)}
              disabled={issuingId !== null}
              className="mt-4 h-10 rounded-lg border border-[#10B981]/40 px-4 text-xs font-semibold text-[#10B981] disabled:cursor-wait disabled:opacity-50"
            >
              {issuingId === request.admin_id ? "Issuing..." : "Confirm payment cleared & issue key"}
            </button>
          ) : null}
        </article>
      ))}
    </div>
  );
}
