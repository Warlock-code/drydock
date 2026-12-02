import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, ADMIN_SESSION_SECONDS, createAdminSession, verifyAdminPassword } from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  const configuredPassword = process.env.DRYDOCK_ADMIN_PASSWORD;
  let password = "";
  try {
    const form = await request.formData();
    password = String(form.get("password") ?? "");
  } catch {
    return NextResponse.redirect(new URL("/admin/requests?error=1", request.url));
  }

  if (!configuredPassword || !verifyAdminPassword(password, configuredPassword)) {
    const error = configuredPassword ? "1" : "not-configured";
    return NextResponse.redirect(new URL(`/admin/requests?error=${error}`, request.url));
  }

  const response = NextResponse.redirect(new URL("/admin/requests", request.url));
  const expiresAt = Math.floor(Date.now() / 1000) + ADMIN_SESSION_SECONDS;
  response.cookies.set(ADMIN_COOKIE_NAME, createAdminSession(configuredPassword, expiresAt), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_SECONDS,
    priority: "high",
  });
  return response;
}
