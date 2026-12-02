import { NextResponse } from "next/server";
import { ADMIN_VIEWS, fetchAdminRows, type AdminView } from "@/lib/admin-data";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function GET(request: Request) {
  if (!await isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const params = new URL(request.url).searchParams;
  const view = params.get("view");
  const offsetText = params.get("offset") || "0";
  const offset = Number(offsetText);
  if (
    !view
    || !ADMIN_VIEWS.includes(view as AdminView)
    || !/^\d+$/.test(offsetText)
    || !Number.isSafeInteger(offset)
    || offset < 0
    || offset > 1_000_000
  ) {
    return NextResponse.json({ error: "Invalid admin data query." }, { status: 400 });
  }

  try {
    const result = await fetchAdminRows(view as AdminView, offset);
    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Admin data query failed:", view, error);
    return NextResponse.json({ error: "Unable to load this admin data section." }, { status: 503 });
  }
}
