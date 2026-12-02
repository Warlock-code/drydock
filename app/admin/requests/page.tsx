import AdminDashboard, {
  type AdminDashboardData,
  type AdminDataset,
} from "@/components/AdminDashboard";
import { LockKeyhole } from "lucide-react";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { ADMIN_VIEWS, fetchAdminRows, type AdminView } from "@/lib/admin-data";

export const instant = false;

const EMPTY_DATASET: AdminDataset = {
  rows: [],
  total: null,
  hasMore: false,
  nextOffset: 0,
  available: false,
};

async function loadView(view: AdminView): Promise<AdminDataset> {
  try {
    return { ...await fetchAdminRows(view, 0), available: true };
  } catch (error) {
    console.error("Admin dashboard could not load a database section:", view, error);
    return EMPTY_DATASET;
  }
}

export default async function AdminRequestsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [authenticated, params] = await Promise.all([isAdminAuthenticated(), searchParams]);
  const configured = Boolean(process.env.DRYDOCK_ADMIN_PASSWORD?.trim());

  if (!authenticated) {
    return (
      <main className="grid-background flex min-h-[calc(100vh-128px)] items-center px-4 py-10 sm:px-6 sm:py-16">
        <div className="mx-auto w-full max-w-md">
          <p className="text-center font-mono text-[10px] tracking-[0.18em] text-[#6EE7B7]">DRYDOCK <span className="text-[#52525B]">/</span> OPERATOR ACCESS</p>
          <section className="mt-4 rounded-3xl border border-[#25252B] bg-[#111113]/95 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.35)] sm:p-8">
            <div className="grid size-12 place-items-center rounded-2xl border border-[#10B981]/25 bg-[#10B981]/10 text-[#6EE7B7]">
              <LockKeyhole size={20} aria-hidden="true" />
            </div>
            <h1 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">Welcome back.</h1>
            <p className="mt-2 text-sm leading-6 text-[#8E8E93]">Sign in to manage requests, subscriptions, and access keys.</p>

            {!configured ? (
              <p className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-950/20 p-4 text-sm leading-6 text-amber-100">
                Admin login is not configured. Set <code>DRYDOCK_ADMIN_PASSWORD</code> in your local `.env.local` or deployment environment. Do not put a real password in the tracked `.env.example`.
              </p>
            ) : (
              <form action="/api/admin/login" method="post" className="mt-6 grid gap-3">
                <label htmlFor="admin-password" className="text-xs font-medium text-[#D4D4D8]">Admin password</label>
                <input
                  id="admin-password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="min-h-12 w-full rounded-xl border border-[#333338] bg-[#09090B] px-4 text-base outline-none transition focus:border-[#10B981]/60"
                />
                {params.error === "1" && <p role="alert" className="text-sm text-red-300">That password did not match.</p>}
                <button type="submit" className="mt-1 min-h-12 w-full rounded-xl bg-[#10B981] px-4 text-sm font-semibold text-[#052E22] transition hover:bg-[#34D399]">Enter dashboard</button>
              </form>
            )}
            <p className="mt-5 border-t border-[#25252B] pt-4 text-xs leading-5 text-[#71717A]">
              Private admin access. Your password is never shown in the dashboard.
            </p>
          </section>
        </div>
      </main>
    );
  }

  const supabaseConfigured = Boolean(
    process.env.SUPABASE_URL?.trim() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim(),
  );
  const datasets = supabaseConfigured
    ? await Promise.all(ADMIN_VIEWS.map((view) => loadView(view)))
    : ADMIN_VIEWS.map(() => EMPTY_DATASET);
  const initialData: AdminDashboardData = {
    problems: datasets[0],
    subscriptions: datasets[1],
    payments: datasets[2],
    keys: datasets[3],
    legacy: datasets[4],
  };
  const config = {
    supabase: supabaseConfigured,
    paystackSecret: Boolean(process.env.PAYSTACK_SECRET_KEY?.trim()),
    webhookSecret: Boolean(process.env.PAYSTACK_WEBHOOK_SECRET?.trim()),
    siteUrl: Boolean(process.env.SITE_URL?.trim()),
    plans: {
      founder: Boolean(process.env.PAYSTACK_PLAN_FOUNDER_CODE?.trim()),
      standard: Boolean(process.env.PAYSTACK_PLAN_STANDARD_CODE?.trim()),
      monthly: Boolean(process.env.PAYSTACK_PLAN_MONTHLY_CODE?.trim()),
    },
  };

  return <AdminDashboard initialData={initialData} config={config} />;
}
