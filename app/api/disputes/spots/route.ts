import { NextResponse } from "next/server";
import { supabaseRpc } from "@/lib/paystack-server";

type FounderSpots = {
  total: number;
  claimed: number;
  remaining: number;
}[];

export async function GET() {
  if (!process.env.SUPABASE_URL?.trim() || !process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
    return NextResponse.json({ error: "Founding subscription availability is not configured." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }

  try {
    const rows = await supabaseRpc<FounderSpots>("get_disputeshield_founder_spots", {});
    const spots = rows[0];
    if (!spots || !Number.isInteger(spots.total) || !Number.isInteger(spots.remaining)) {
      return NextResponse.json({ error: "Founding subscription availability is unavailable." }, {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      });
    }

    return NextResponse.json(spots, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("DisputeShield founding subscription count failed:", error);
    return NextResponse.json({ error: "Founding subscription availability is unavailable." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
