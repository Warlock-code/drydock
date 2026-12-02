import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

type IssueResult = {
  issued: boolean;
  error: string | null;
  key_code: string | null;
  buyer_email: string | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  if (!await isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!isRecord(payload) || payload.confirmedPaid !== true || typeof payload.requestId !== "number" || !Number.isSafeInteger(payload.requestId)) {
    return NextResponse.json({ error: "Confirm cleared payment and provide a valid request ID." }, { status: 400 });
  }

  const supabaseUrl = process.env.SUPABASE_URL?.trim().replace(/^["']|["']$/g, "").replace(/\/+$/, "");
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim().replace(/^["']|["']$/g, "");
  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: "Key issuance is not configured." }, { status: 503 });
  }

  const keyCode = `DS-${randomBytes(18).toString("hex").toUpperCase()}`;
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/issue_disputeshield_key`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_request_id: payload.requestId,
        p_key_code: keyCode,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("DisputeShield key issuance RPC failed:", response.status, await response.text());
      return NextResponse.json({ error: "Unable to issue an access key." }, { status: 503 });
    }

    const results = (await response.json()) as IssueResult[];
    const result = results[0];
    if (!result) {
      return NextResponse.json({ error: "Key issuance returned no result." }, { status: 503 });
    }
    if (!result.issued || !result.key_code || !result.buyer_email) {
      return NextResponse.json({ error: result.error || "Unable to issue an access key." }, { status: 409 });
    }

    return NextResponse.json({
      ok: true,
      keyCode: result.key_code,
      buyerEmail: result.buyer_email,
    }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("DisputeShield key issuance failed:", error);
    return NextResponse.json({ error: "Unable to issue an access key." }, { status: 503 });
  }
}
