import { NextResponse } from "next/server";
import { catalog } from "@/lib/catalog";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(value: unknown, maxLength: number) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length > 0 && text.length <= maxLength ? text : null;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const branch = readText(payload.branch, 100);
  const problem = readText(payload.problem, 2000);
  const willingnessToPay = readText(payload.willingnessToPay, 100);
  const urgency = readText(payload.urgency, 20);
  const email = readText(payload.email, 254);
  const rawDetails = payload.details;
  const details = rawDetails === undefined
    ? ""
    : typeof rawDetails === "string" && rawDetails.trim().length <= 2000
      ? rawDetails.trim()
      : null;
  const knownBranches = new Set([...catalog.map((vertical) => vertical.name), "Other / not sure"]);

  if (!branch || !knownBranches.has(branch)) {
    return NextResponse.json({ error: "Choose a valid business area." }, { status: 400 });
  }
  if (!problem || problem.length < 10) {
    return NextResponse.json({ error: "Describe the problem in at least 10 characters." }, { status: 400 });
  }
  if (!willingnessToPay) {
    return NextResponse.json({ error: "Tell us what you would be willing to pay." }, { status: 400 });
  }
  if (!urgency || !["ASAP", "SOON", "EXPLORING"].includes(urgency)) {
    return NextResponse.json({ error: "Choose a valid timeframe." }, { status: 400 });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (details === null) {
    return NextResponse.json({ error: "Additional details must be 2,000 characters or fewer." }, { status: 400 });
  }

  const supabaseUrl = process.env.SUPABASE_URL?.trim().replace(/^["']|["']$/g, "").replace(/\/+$/, "");
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim().replace(/^["']|["']$/g, "");
  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: "Problem request storage is not configured." }, { status: 503 });
  }

  const record = {
    branch,
    problem,
    willingness_to_pay: willingnessToPay,
    monthlyBudget: willingnessToPay,
    urgency,
    details,
    email,
    status: "NEW",
    created_at: new Date().toISOString(),
  };

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/problem_requests`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(record),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Supabase rejected a problem-request insert.", { status: response.status });
      return NextResponse.json({ error: "We couldn't save your request. Please try again later." }, { status: 503 });
    }
  } catch (error) {
    console.error(
      "Supabase problem-request storage is unavailable.",
      error instanceof Error ? error.message : "Unknown network error.",
    );
    return NextResponse.json({ error: "We couldn't save your request. Please try again later." }, { status: 503 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
