"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Copy,
  Database,
  LockKeyhole,
  RefreshCw,
  Search,
  ShieldAlert,
} from "lucide-react";
import { ADMIN_VIEWS, type AdminRow, type AdminView } from "@/lib/admin-data";

export type AdminDataset = {
  rows: AdminRow[];
  total: number | null;
  hasMore: boolean;
  nextOffset: number;
  available: boolean;
};

export type AdminDashboardData = Record<AdminView, AdminDataset>;

export type AdminDashboardConfig = {
  supabase: boolean;
  paystackSecret: boolean;
  webhookSecret: boolean;
  siteUrl: boolean;
  plans: Record<"founder" | "standard" | "monthly", boolean>;
};

type AdminDashboardProps = {
  initialData: AdminDashboardData;
  config: AdminDashboardConfig;
};

const VIEW_LABELS: Record<AdminView, string> = {
  problems: "Requests",
  subscriptions: "Subscriptions",
  payments: "Payments",
  keys: "Access keys",
  legacy: "Legacy reports",
};

const panelClass = "rounded-2xl border border-[#25252B] bg-[#111113] shadow-[0_14px_36px_rgba(0,0,0,0.16)]";
const buttonClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#333338] bg-[#151518] px-4 text-xs font-semibold transition hover:border-[#55555D] hover:bg-[#1A1A1E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] disabled:cursor-wait disabled:opacity-50";

function value(row: AdminRow, key: string, fallback = "—") {
  const entry = row[key];
  return typeof entry === "string" || typeof entry === "number" ? String(entry) : fallback;
}

function dateValue(row: AdminRow, key: string) {
  const entry = row[key];
  if (typeof entry !== "string" || !entry) return "Not available";
  const date = new Date(entry);
  return Number.isNaN(date.getTime()) ? "Not available" : date.toLocaleString();
}

function statusClass(status: string) {
  if (["active", "NEW", "KEY_ISSUED"].includes(status)) return "border-[#10B981]/30 bg-[#10B981]/10 text-[#A7F3D0]";
  if (["payment_failed", "failed", "revoked"].includes(status)) return "border-red-500/30 bg-red-950/20 text-red-300";
  if (["pending", "REVIEWED", "non_renewing"].includes(status)) return "border-amber-500/30 bg-amber-950/20 text-amber-200";
  return "border-[#333338] bg-[#09090B] text-[#B3B3B8]";
}

function statusBadge(status: string) {
  return <span className={`inline-flex min-h-7 items-center rounded-full border px-3 font-mono text-[10px] ${statusClass(status)}`}>{status.replaceAll("_", " ").toUpperCase()}</span>;
}

function isAdminView(view: string): view is AdminView {
  return ADMIN_VIEWS.includes(view as AdminView);
}

export default function AdminDashboard({ initialData, config }: AdminDashboardProps) {
  const [data, setData] = useState(initialData);
  const [activeView, setActiveView] = useState<"overview" | AdminView>("overview");
  const [search, setSearch] = useState("");
  const [busyAction, setBusyAction] = useState("");
  const [confirmKey, setConfirmKey] = useState("");
  const [confirmLegacyId, setConfirmLegacyId] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const filteredRows = useMemo(() => {
    if (activeView === "overview") return [];
    const query = search.trim().toLowerCase();
    const rows = data[activeView].rows;
    if (!query) return rows;
    return rows.filter((row) => Object.values(row).some((entry) => String(entry ?? "").toLowerCase().includes(query)));
  }, [activeView, data, search]);

  async function loadView(view: AdminView, offset: number, append: boolean) {
    setBusyAction(`load:${view}`);
    setError("");
    try {
      const response = await fetch(`/api/admin/data?view=${view}&offset=${offset}`, { cache: "no-store" });
      const result = await response.json().catch(() => null);
      if (!response.ok || !Array.isArray(result?.rows)) {
        throw new Error(result?.error || `Unable to load ${VIEW_LABELS[view].toLowerCase()}.`);
      }

      setData((current) => ({
        ...current,
        [view]: {
          rows: append ? [...current[view].rows, ...result.rows] : result.rows,
          total: typeof result.total === "number" ? result.total : null,
          hasMore: Boolean(result.hasMore),
          nextOffset: typeof result.nextOffset === "number" ? result.nextOffset : offset,
          available: true,
        },
      }));
      setNotice(`${VIEW_LABELS[view]} refreshed.`);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load this section.");
    } finally {
      setBusyAction("");
    }
  }

  async function updateProblemStatus(id: number, status: string) {
    setBusyAction(`problem:${id}`);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/problem-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) throw new Error(result?.error || "Unable to update request.");
      setData((current) => ({
        ...current,
        problems: {
          ...current.problems,
          rows: current.problems.rows.map((row) => row.id === id ? { ...row, status: result.status } : row),
        },
      }));
      setNotice("Request status saved.");
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Unable to update request.");
    } finally {
      setBusyAction("");
    }
  }

  async function revokeKey(keyCode: string) {
    setBusyAction(`revoke:${keyCode}`);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/revoke-access-key", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyCode }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) throw new Error(result?.error || "Unable to revoke this key.");
      setData((current) => ({
        ...current,
        keys: {
          ...current.keys,
          rows: current.keys.rows.map((row) => row.key_code === keyCode ? { ...row, status: "revoked" } : row),
        },
        subscriptions: {
          ...current.subscriptions,
          rows: current.subscriptions.rows.map((row) => row.key_code === keyCode ? { ...row, status: "non_renewing" } : row),
        },
      }));
      setConfirmKey("");
      setNotice(result.renewalStopped ? "Access revoked and linked Paystack renewal stopped." : "Access revoked.");
    } catch (revokeError) {
      setError(revokeError instanceof Error ? revokeError.message : "Unable to revoke this key.");
    } finally {
      setBusyAction("");
    }
  }

  async function issueLegacyKey(adminId: number) {
    if (confirmLegacyId !== adminId) {
      setConfirmLegacyId(adminId);
      return;
    }

    setBusyAction(`issue:${adminId}`);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/issue-access-key", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId: adminId, confirmedPaid: true }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok || typeof result.keyCode !== "string") {
        throw new Error(result?.error || "Unable to issue the access key.");
      }
      setData((current) => ({
        ...current,
        legacy: {
          ...current.legacy,
          rows: current.legacy.rows.map((row) => row.admin_id === adminId
            ? { ...row, status: "KEY_ISSUED", key_code: result.keyCode }
            : row),
        },
      }));
      setConfirmLegacyId(null);
      setNotice("Legacy key issued; deliver it manually to the verified buyer.");
      await loadView("keys", 0, false);
    } catch (issueError) {
      setError(issueError instanceof Error ? issueError.message : "Unable to issue the access key.");
    } finally {
      setBusyAction("");
    }
  }

  async function copyValue(label: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setNotice(`${label} copied.`);
    } catch {
      setError(`Could not copy ${label.toLowerCase()}. Select and copy it manually.`);
    }
  }

  const recordCount = (view: AdminView) => data[view].total ?? data[view].rows.length;
  const checks = [
    { label: "Supabase connection", ready: config.supabase },
    { label: "Paystack secret key", ready: config.paystackSecret },
    { label: "Webhook signing secret", ready: config.webhookSecret },
    { label: "Public site URL", ready: config.siteUrl },
    { label: "Founder plan", ready: config.plans.founder },
    { label: "Standard and monthly plans", ready: config.plans.standard && config.plans.monthly },
  ];
  const missingConfigCount = checks.filter((check) => !check.ready).length;
  const selectView = (view: string) => {
    if (view === "overview" || isAdminView(view)) {
      setActiveView(view);
      setSearch("");
    }
  };

  return (
    <main className="min-h-[calc(100vh-64px)] overflow-x-hidden bg-[#09090B]">
      <div className="mx-auto max-w-7xl px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-5 sm:px-6 md:py-10 lg:px-8">
        <header className={`${panelClass} overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.12),transparent_44%)] p-5 sm:p-7`}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#10B981]/25 bg-[#10B981]/10 text-[#6EE7B7]">
                <LockKeyhole size={19} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#6EE7B7]">DRYDOCK <span className="text-[#52525B]">/</span> ADMIN</p>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Control room</h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#A1A1AA]">
                  Your requests, subscriptions, payments, and access keys in one place.
                </p>
              </div>
            </div>
            <form action="/api/admin/logout" method="post" className="shrink-0">
              <button type="submit" className={buttonClass}>Sign out</button>
            </form>
          </div>
        </header>

        <details className={`${panelClass} group mt-4`}>
          <summary className="flex min-h-[76px] cursor-pointer list-none items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${missingConfigCount === 0 ? "bg-[#10B981]/10 text-[#6EE7B7]" : "bg-amber-400/10 text-amber-200"}`}>
                <Database size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">Deployment setup</span>
                <span className="mt-1 block truncate text-xs text-[#8E8E93]">
                  {missingConfigCount === 0 ? "Core services are configured" : `${missingConfigCount} configuration checks need attention`}
                </span>
              </span>
            </div>
            <span className="flex shrink-0 items-center gap-2">
              <span className={`hidden rounded-full px-3 py-1 font-mono text-[9px] sm:inline-flex ${missingConfigCount === 0 ? "bg-[#10B981]/10 text-[#6EE7B7]" : "bg-amber-400/10 text-amber-200"}`}>
                {missingConfigCount === 0 ? "READY" : "CHECK SETUP"}
              </span>
              <ChevronDown size={17} className="text-[#8E8E93] transition-transform group-open:rotate-180" aria-hidden="true" />
            </span>
          </summary>
          <div className="border-t border-[#25252B] p-4 sm:p-5">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {checks.map(({ label, ready }) => (
                <div key={label} className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[#25252B] bg-[#09090B]/70 px-3 py-2">
                  <span className="text-xs text-[#B3B3B8]">{label}</span>
                  <span className={`shrink-0 font-mono text-[10px] ${ready ? "text-[#6EE7B7]" : "text-amber-200"}`}>
                    {ready ? "SET" : "MISSING"}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-[#71717A]">
              Secret values stay in Vercel or `.env.local`; this dashboard never displays them.
            </p>
          </div>
        </details>

        <div className="sticky top-16 z-30 -mx-4 mt-4 border-y border-[#25252B] bg-[#09090B]/95 px-4 py-3 backdrop-blur md:hidden">
          <label htmlFor="admin-section" className="sr-only">Choose dashboard section</label>
          <select
            id="admin-section"
            value={activeView}
            onChange={(event) => selectView(event.currentTarget.value)}
            className="min-h-12 w-full rounded-xl border border-[#333338] bg-[#111113] px-4 text-base font-medium text-white outline-none focus:border-[#10B981]/60"
          >
            <option value="overview">Overview</option>
            {ADMIN_VIEWS.map((view) => (
              <option key={view} value={view}>{VIEW_LABELS[view]} · {recordCount(view)}</option>
            ))}
          </select>
        </div>

        <nav className="sticky top-16 z-30 mt-4 hidden rounded-2xl border border-[#25252B] bg-[#111113]/95 p-2 backdrop-blur md:block" aria-label="Dashboard sections">
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => selectView("overview")} className={`min-h-11 rounded-xl px-4 text-xs font-semibold transition ${activeView === "overview" ? "bg-[#10B981] text-[#052E22]" : "text-[#A1A1AA] hover:bg-[#1A1A1E] hover:text-white"}`}>Overview</button>
            {ADMIN_VIEWS.map((view) => (
              <button key={view} type="button" onClick={() => selectView(view)} className={`min-h-11 rounded-xl px-4 text-xs font-semibold transition ${activeView === view ? "bg-[#10B981] text-[#052E22]" : "text-[#A1A1AA] hover:bg-[#1A1A1E] hover:text-white"}`}>
                {VIEW_LABELS[view]} <span className="ml-1 opacity-70">{recordCount(view)}</span>
              </button>
            ))}
          </div>
        </nav>

        {error && <p role="alert" className="mt-4 rounded-xl border border-red-500/30 bg-red-950/20 p-4 text-sm leading-6 text-red-200">{error}</p>}
        {notice && <p role="status" className="mt-4 rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 p-4 text-sm leading-6 text-[#A7F3D0]">{notice}</p>}

        {activeView === "overview" ? (
          <section className="mt-5">
            <div className="mb-3 flex items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[9px] tracking-[0.14em] text-[#71717A]">LIVE WORKSPACE</p>
                <h2 className="mt-1 text-lg font-semibold">Your studio at a glance</h2>
              </div>
              <span className="pb-1 text-[10px] text-[#71717A]">Updated when opened</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
              {ADMIN_VIEWS.map((view) => (
                <button key={view} type="button" onClick={() => selectView(view)} className={`${panelClass} group min-h-28 p-4 text-left transition hover:border-[#3B6C5A] hover:bg-[#131816]`}>
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] tracking-[0.1em] text-[#A1A1AA]">{VIEW_LABELS[view].toUpperCase()}</span>
                    <ArrowRight size={14} className="text-[#52525B] transition group-hover:translate-x-0.5 group-hover:text-[#6EE7B7]" aria-hidden="true" />
                  </span>
                  <span className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-semibold tracking-tight">{recordCount(view)}</span>
                    <span className={`text-[9px] font-medium ${data[view].available ? "text-[#6EE7B7]" : "text-amber-200"}`}>
                      {data[view].available ? "READY" : "UNAVAILABLE"}
                    </span>
                  </span>
                  <span className="mt-1 block text-[10px] text-[#71717A]">{data[view].available ? "records available" : "check connection"}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <section className={`${panelClass} p-4 sm:p-5`}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.12em] text-[#71717A]">INBOX</p>
                    <h2 className="mt-1 text-sm font-semibold">Latest requests</h2>
                  </div>
                  <button type="button" onClick={() => selectView("problems")} className="inline-flex min-h-11 items-center gap-1 px-2 text-xs font-semibold text-[#6EE7B7] hover:text-white">
                    View all <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
                {data.problems.rows.slice(0, 3).map((row) => (
                  <article key={value(row, "id")} className="border-t border-[#222226] py-3 first:mt-2">
                    <p className="text-sm font-medium leading-5">{value(row, "problem")}</p>
                    <p className="mt-1 break-all text-xs text-[#8E8E93]">{value(row, "branch")} · {value(row, "email")}</p>
                  </article>
                ))}
                {data.problems.rows.length === 0 && (
                  <p className="mt-4 rounded-xl border border-dashed border-[#333338] px-4 py-5 text-sm leading-6 text-[#8E8E93]">
                    {data.problems.available ? "No requests yet. New submissions will appear here." : "Request data is unavailable until Supabase is configured."}
                  </p>
                )}
              </section>
              <section className={`${panelClass} p-4 sm:p-5`}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.12em] text-[#71717A]">BILLING</p>
                    <h2 className="mt-1 text-sm font-semibold">Latest subscriptions</h2>
                  </div>
                  <button type="button" onClick={() => selectView("subscriptions")} className="inline-flex min-h-11 items-center gap-1 px-2 text-xs font-semibold text-[#6EE7B7] hover:text-white">
                    View all <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
                {data.subscriptions.rows.slice(0, 3).map((row) => (
                  <article key={value(row, "reference")} className="flex items-center justify-between gap-3 border-t border-[#222226] py-3 first:mt-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{value(row, "email")}</p>
                      <p className="mt-1 text-xs text-[#8E8E93]">{value(row, "tier")} · GHS {((Number(row.amount) || 0) / 100).toLocaleString("en-GH")}</p>
                    </div>
                    {statusBadge(value(row, "status", "unknown"))}
                  </article>
                ))}
                {data.subscriptions.rows.length === 0 && (
                  <p className="mt-4 rounded-xl border border-dashed border-[#333338] px-4 py-5 text-sm leading-6 text-[#8E8E93]">
                    {data.subscriptions.available ? "No subscriptions yet. New Paystack checkouts will appear here." : "Subscription data is unavailable until Supabase is configured."}
                  </p>
                )}
              </section>
            </div>
          </section>
        ) : (
          <section className="mt-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[9px] tracking-[0.14em] text-[#71717A]">RECORDS <span className="text-[#52525B]">/</span> {VIEW_LABELS[activeView].toUpperCase()}</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">{VIEW_LABELS[activeView]}</h2>
                <p className="mt-1 text-sm text-[#8E8E93]">
                  {data[activeView].total === null ? `${data[activeView].rows.length} loaded` : `${data[activeView].total} total records`}
                </p>
              </div>
              <button type="button" onClick={() => void loadView(activeView, 0, false)} disabled={busyAction !== ""} className={buttonClass}>
                <RefreshCw size={15} className={busyAction === `load:${activeView}` ? "animate-spin" : ""} aria-hidden="true" /> Refresh
              </button>
            </div>

            <label className={`${panelClass} mt-4 flex min-h-14 items-center gap-3 px-4 focus-within:border-[#10B981]/50`}>
              <Search size={17} className="shrink-0 text-[#71717A]" aria-hidden="true" />
              <span className="sr-only">Search {VIEW_LABELS[activeView].toLowerCase()}</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={`Search ${VIEW_LABELS[activeView].toLowerCase()}...`}
                className="min-h-12 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[#71717A] sm:text-sm"
              />
            </label>

            {!data[activeView].available ? (
              <div className={`${panelClass} mt-4 border-amber-500/30 p-5 text-sm leading-6 text-amber-100`}>
                This section could not load. Check the Supabase connection and confirm its migration has been applied.
              </div>
            ) : filteredRows.length === 0 ? (
              <div className={`${panelClass} mt-4 p-6 text-sm leading-6 text-[#8E8E93]`}>
                {search ? "No records match that search." : "No records yet."}
              </div>
            ) : (
              <div className="mt-4 grid gap-3">
                {activeView === "problems" && filteredRows.map((row) => {
                  const id = Number(row.id);
                  return (
                    <article key={id} className={`${panelClass} min-w-0 p-4 sm:p-5`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">{statusBadge(value(row, "status", "NEW"))}<span className="font-mono text-[9px] text-[#8E8E93]">{value(row, "branch")}</span></div>
                        <time className="text-[10px] text-[#77777F]">{dateValue(row, "created_at")}</time>
                      </div>
                      <h3 className="mt-3 break-words text-sm font-semibold leading-6">{value(row, "problem")}</h3>
                      <div className="mt-3 grid gap-2 text-xs text-[#B3B3B8] sm:grid-cols-2">
                        <p className="break-all">Contact: {value(row, "email")}</p>
                        <p>Willingness to pay: {value(row, "willingness_to_pay")}</p>
                        <p>Urgency: {value(row, "urgency")}</p>
                      </div>
                      {value(row, "details", "") && <p className="mt-3 break-words text-xs leading-5 text-[#8E8E93]">{value(row, "details", "")}</p>}
                      <label className="mt-4 block max-w-xs text-[10px] text-[#8E8E93]">
                        Request status
                        <select
                          value={value(row, "status", "NEW")}
                          disabled={busyAction === `problem:${id}`}
                          onChange={(event) => void updateProblemStatus(id, event.target.value)}
                          className="mt-2 min-h-11 w-full rounded-lg border border-[#333338] bg-[#09090B] px-3 text-base text-white sm:text-xs"
                        >
                          <option value="NEW">New</option>
                          <option value="REVIEWED">Reviewed</option>
                          <option value="ARCHIVED">Archived</option>
                        </select>
                      </label>
                    </article>
                  );
                })}

                {activeView === "subscriptions" && filteredRows.map((row) => {
                  const keyCode = value(row, "key_code", "");
                  return (
                    <article key={value(row, "reference")} className={`${panelClass} min-w-0 p-4 sm:p-5`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {statusBadge(value(row, "status", "unknown"))}
                        <span className="font-mono text-[9px] text-[#10B981]">{value(row, "tier").toUpperCase()}</span>
                      </div>
                      <p className="mt-3 break-all text-sm font-medium">{value(row, "email")}</p>
                      <div className="mt-3 grid gap-2 text-xs text-[#8E8E93] sm:grid-cols-2">
                        <p>Charge: GHS {((Number(row.amount) || 0) / 100).toLocaleString("en-GH")} / {value(row, "currency")}</p>
                        <p>Paid: {dateValue(row, "paid_at")}</p>
                        <p>Next renewal: {dateValue(row, "next_payment_date")}</p>
                        <p>Created: {dateValue(row, "created_at")}</p>
                      </div>
                      <p className="mt-3 break-all rounded-lg border border-[#222226] bg-[#09090B] p-3 font-mono text-[10px] text-[#8E8E93]">Reference: {value(row, "reference")}</p>
                      {keyCode && (
                        <div className="mt-3 flex flex-col gap-2 rounded-lg border border-[#10B981]/20 bg-[#09090B] p-3 sm:flex-row sm:items-center">
                          <code className="min-w-0 flex-1 break-all font-mono text-xs text-[#10B981]">{keyCode}</code>
                          <button type="button" onClick={() => void copyValue("Access key", keyCode)} className={buttonClass}><Copy size={13} /> Copy key</button>
                        </div>
                      )}
                      {keyCode && value(row, "status") !== "non_renewing" && (
                        <KeyRevokeControls
                          busy={busyAction === `revoke:${keyCode}`}
                          confirming={confirmKey === keyCode}
                          onConfirm={() => setConfirmKey(keyCode)}
                          onCancel={() => setConfirmKey("")}
                          onRevoke={() => void revokeKey(keyCode)}
                        />
                      )}
                    </article>
                  );
                })}

                {activeView === "payments" && filteredRows.map((row) => (
                  <article key={value(row, "reference")} className={`${panelClass} min-w-0 p-4 sm:p-5`}>
                    <p className="font-mono text-[9px] text-[#10B981]">VERIFIED PAYMENT EVENT</p>
                    <p className="mt-2 break-all text-xs font-medium">Transaction: {value(row, "reference")}</p>
                    <p className="mt-2 break-all text-[10px] text-[#8E8E93]">Checkout: {value(row, "order_reference")}</p>
                    <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-[#B3B3B8]">
                      <span>GHS {((Number(row.amount) || 0) / 100).toLocaleString("en-GH")} / {value(row, "currency")}</span>
                      <time>{dateValue(row, "created_at")}</time>
                    </div>
                  </article>
                ))}

                {activeView === "keys" && filteredRows.map((row) => {
                  const keyCode = value(row, "key_code");
                  const status = value(row, "status", "unknown");
                  return (
                    <article key={keyCode} className={`${panelClass} min-w-0 p-4 sm:p-5`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">{statusBadge(status)}<span className="text-[10px] text-[#8E8E93]">{value(row, "tier", "legacy")}</span></div>
                      <p className="mt-3 break-all font-mono text-xs text-[#10B981]">{keyCode}</p>
                      <div className="mt-3 grid gap-2 text-xs text-[#B3B3B8] sm:grid-cols-2">
                        <p className="break-all">Buyer: {value(row, "buyer_email")}</p>
                        <p>Provider: {value(row, "payment_provider", "manual / legacy")}</p>
                        <p>Expires: {dateValue(row, "expires_at")}</p>
                        <p>Issued: {dateValue(row, "created_at")}</p>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <button type="button" onClick={() => void copyValue("Access key", keyCode)} className={buttonClass}><Copy size={13} /> Copy key</button>
                        {status !== "revoked" && (
                          <KeyRevokeControls
                            busy={busyAction === `revoke:${keyCode}`}
                            confirming={confirmKey === keyCode}
                            onConfirm={() => setConfirmKey(keyCode)}
                            onCancel={() => setConfirmKey("")}
                            onRevoke={() => void revokeKey(keyCode)}
                          />
                        )}
                      </div>
                    </article>
                  );
                })}

                {activeView === "legacy" && filteredRows.map((row) => {
                  const adminId = Number(row.admin_id);
                  const keyCode = value(row, "key_code", "");
                  const canIssue = value(row, "status") === "PAYMENT_REPORTED" && !keyCode;
                  return (
                    <article key={adminId} className={`${panelClass} min-w-0 p-4 sm:p-5`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">{statusBadge(value(row, "status", "unknown"))}<time className="text-[10px] text-[#77777F]">{dateValue(row, "created_at")}</time></div>
                      <div className="mt-3 grid gap-2 text-xs text-[#B3B3B8] sm:grid-cols-2">
                        <p className="break-all">Buyer: {value(row, "email")}</p>
                        <p>Plan: {value(row, "plan")}</p>
                        <p>Reported amount: {value(row, "amount")}</p>
                        <p className="break-all sm:col-span-2">Old transfer reference: {value(row, "reference")}</p>
                      </div>
                      {keyCode && <p className="mt-3 break-all rounded-lg border border-[#222226] bg-[#09090B] p-3 font-mono text-xs text-[#10B981]">{keyCode}</p>}
                      {canIssue && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button type="button" disabled={busyAction === `issue:${adminId}`} onClick={() => void issueLegacyKey(adminId)} className={`${buttonClass} border-[#10B981]/40 text-[#A7F3D0]`}>
                            {busyAction === `issue:${adminId}` ? "Issuing..." : confirmLegacyId === adminId ? "Confirm cleared payment" : "Issue legacy key"}
                          </button>
                          {confirmLegacyId === adminId && <button type="button" onClick={() => setConfirmLegacyId(null)} className={buttonClass}>Keep pending</button>}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}

            {data[activeView].hasMore && (
              <button
                type="button"
                onClick={() => void loadView(activeView, data[activeView].nextOffset, true)}
                disabled={busyAction !== ""}
                className={`${buttonClass} mt-4 w-full`}
              >
                {busyAction === `load:${activeView}` ? "Loading..." : "Load older records"}
              </button>
            )}
          </section>
        )}
      </div>
    </main>
  );
}

function KeyRevokeControls({
  busy,
  confirming,
  onConfirm,
  onCancel,
  onRevoke,
}: {
  busy: boolean;
  confirming: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  onRevoke: () => void;
}) {
  if (confirming) {
    return (
      <div className="mt-3 flex flex-col gap-2 rounded-lg border border-red-500/30 bg-red-950/10 p-3 sm:flex-row sm:items-center">
        <p className="flex min-w-0 flex-1 items-start gap-2 text-xs leading-5 text-red-200">
          <ShieldAlert size={15} className="mt-0.5 shrink-0" />
          This disables access and attempts to stop future Paystack renewal.
        </p>
        <div className="flex gap-2">
          <button type="button" disabled={busy} onClick={onRevoke} className="min-h-11 rounded-lg bg-red-500/20 px-4 text-xs font-semibold text-red-200 disabled:opacity-50">
            {busy ? "Working..." : "Confirm revoke"}
          </button>
          <button type="button" onClick={onCancel} className={buttonClass}>Cancel</button>
        </div>
      </div>
    );
  }
  return (
    <button type="button" onClick={onConfirm} className="min-h-11 rounded-lg border border-red-500/30 px-4 text-xs font-semibold text-red-200 hover:bg-red-950/20">
      Revoke key
    </button>
  );
}
