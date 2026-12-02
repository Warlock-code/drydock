import { getSupabaseConfig } from "@/lib/paystack-server";

export const ADMIN_VIEWS = ["problems", "subscriptions", "payments", "keys", "legacy"] as const;
export type AdminView = (typeof ADMIN_VIEWS)[number];
export type AdminRow = Record<string, unknown>;

const VIEW_CONFIG: Record<AdminView, { table: string; select: string; order: string }> = {
  problems: {
    table: "problem_requests",
    select: "id,branch,problem,willingness_to_pay,urgency,details,email,status,created_at",
    order: "created_at.desc",
  },
  subscriptions: {
    table: "paystack_orders",
    select: "reference,email,tier,amount,currency,status,key_code,paid_at,next_payment_date,created_at",
    order: "created_at.desc",
  },
  payments: {
    table: "paystack_transactions",
    select: "reference,order_reference,amount,currency,created_at",
    order: "created_at.desc",
  },
  keys: {
    table: "access_keys",
    select: "key_code,status,buyer_email,tier,payment_provider,expires_at,created_at,paystack_order_reference",
    order: "created_at.desc",
  },
  legacy: {
    table: "access_requests",
    select: "admin_id,email,reference,plan,amount,status,key_code,created_at",
    order: "created_at.desc",
  },
};

export type AdminRowsResult = {
  rows: AdminRow[];
  nextOffset: number;
  total: number | null;
  hasMore: boolean;
};

export async function fetchAdminRows(view: AdminView, offset: number, limit = 50): Promise<AdminRowsResult> {
  const config = VIEW_CONFIG[view];
  const { url, key } = getSupabaseConfig();
  const headers = new Headers({
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Range-Unit": "items",
    Range: `${offset}-${offset + limit - 1}`,
    Prefer: "count=exact",
  });
  const query = new URLSearchParams({
    select: config.select,
    order: config.order,
  });
  const response = await fetch(`${url}/rest/v1/${config.table}?${query.toString()}`, {
    headers,
    cache: "no-store",
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`Admin ${view} query failed (${response.status}): ${text}`);
  }

  let rows: unknown;
  try {
    rows = JSON.parse(text) as unknown;
  } catch {
    throw new Error(`Admin ${view} query returned invalid JSON.`);
  }
  if (!Array.isArray(rows) || rows.some((row) => typeof row !== "object" || row === null || Array.isArray(row))) {
    throw new Error(`Admin ${view} query returned an invalid row set.`);
  }

  const contentRange = response.headers.get("content-range");
  const totalMatch = contentRange?.match(/\/(\d+|\*)$/);
  const total = totalMatch && totalMatch[1] !== "*" ? Number(totalMatch[1]) : null;
  const typedRows = rows as AdminRow[];
  return {
    rows: typedRows,
    nextOffset: offset + typedRows.length,
    total,
    hasMore: total === null ? typedRows.length === limit : offset + typedRows.length < total,
  };
}
