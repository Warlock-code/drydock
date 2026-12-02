import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "drydock_admin";
export const ADMIN_SESSION_SECONDS = 60 * 60 * 8;

function secureEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function verifyAdminPassword(candidate: string, expected: string) {
  return secureEqual(candidate, expected);
}

export function createAdminSession(password: string, expiresAt: number) {
  const payload = String(expiresAt);
  const signature = createHmac("sha256", password).update(payload).digest("hex");
  return `${payload}.${signature}`;
}

export function verifyAdminSession(value: string | undefined, password: string, now = Date.now()) {
  if (!value) return false;
  const [expiresAtText, signature, extra] = value.split(".");
  if (extra !== undefined || !/^\d{10}$/.test(expiresAtText) || !/^[a-f0-9]{64}$/.test(signature)) {
    return false;
  }

  const expiresAt = Number(expiresAtText);
  const nowSeconds = Math.floor(now / 1000);
  if (expiresAt <= nowSeconds || expiresAt > nowSeconds + ADMIN_SESSION_SECONDS + 30) return false;

  return secureEqual(signature, createHmac("sha256", password).update(expiresAtText).digest("hex"));
}

export async function isAdminAuthenticated() {
  const password = process.env.DRYDOCK_ADMIN_PASSWORD;
  if (!password) return false;

  const cookieStore = await cookies();
  return verifyAdminSession(cookieStore.get(ADMIN_COOKIE_NAME)?.value, password);
}
