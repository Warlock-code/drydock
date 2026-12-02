import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isJsonRecord, supabaseRest } from "@/lib/paystack-server";

const ALLOWED_STATUSES = ["NEW", "REVIEWED", "ARCHIVED"] as const;

export async function PATCH(request: Request) {
  if (!await isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!isJsonRecord(payload) || typeof payload.id !== "number" || !Number.isSafeInteger(payload.id)) {
    return NextResponse.json({ error: "A valid problem request ID is required." }, { status: 400 });
  }
  if (typeof payload.status !== "string" || !ALLOWED_STATUSES.includes(payload.status as typeof ALLOWED_STATUSES[number])) {
    return NextResponse.json({ error: "Choose an allowed request status." }, { status: 400 });
  }

  try {
    const rows = await supabaseRest<Array<{ id: number; status: string }>>(
      `problem_requests?id=eq.${payload.id}&select=id,status`,
      {
        method: "PATCH",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({ status: payload.status }),
      },
    );
    if (!rows[0]) {
      return NextResponse.json({ error: "Problem request was not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, id: rows[0].id, status: rows[0].status }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Admin could not update a problem request:", error);
    return NextResponse.json({ error: "Unable to update this problem request." }, { status: 503 });
  }
}
