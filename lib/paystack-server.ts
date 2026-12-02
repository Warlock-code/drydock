import { createHmac, timingSafeEqual } from "node:crypto";

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cleanEnv(value: string | undefined) {
  return value?.trim().replace(/^["']|["']$/g, "");
}

export function getSupabaseConfig() {
  const url = cleanEnv(process.env.SUPABASE_URL)?.replace(/\/+$/, "");
  const key = cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!url || !key) throw new Error("Supabase server configuration is missing.");
  return { url, key };
}

export async function supabaseRest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const { url, key } = getSupabaseConfig();
  const headers = new Headers(init.headers);
  headers.set("apikey", key);
  headers.set("Authorization", `Bearer ${key}`);
  headers.set("Content-Type", "application/json");

  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`Supabase request failed (${response.status}): ${text}`);
  }
  if (!text) return undefined as T;

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error("Supabase returned an invalid response.");
  }
}

export async function supabaseRpc<T>(name: string, body: JsonRecord): Promise<T> {
  return supabaseRest<T>(`rpc/${encodeURIComponent(name)}`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function paystackRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const secretKey = cleanEnv(process.env.PAYSTACK_SECRET_KEY);
  if (!secretKey) throw new Error("Paystack server configuration is missing.");

  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${secretKey}`);
  headers.set("Content-Type", "application/json");

  const response = await fetch(`https://api.paystack.co${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
  const text = await response.text();
  let payload: unknown;
  try {
    payload = JSON.parse(text);
  } catch {
    throw new Error(`Paystack returned an invalid response (${response.status}).`);
  }

  if (!response.ok || !isRecord(payload) || payload.status !== true) {
    const message = isRecord(payload) && typeof payload.message === "string"
      ? payload.message
      : `Paystack request failed (${response.status}).`;
    throw new Error(message);
  }

  return payload.data as T;
}

export function isJsonRecord(value: unknown): value is JsonRecord {
  return isRecord(value);
}

function matchesSha512Signature(expected: Buffer, signature: string) {
  if (!/^[a-f0-9]{128}$/.test(signature)) return false;
  const supplied = Buffer.from(signature, "hex");
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

export function verifyPaystackSignature(rawBody: Uint8Array, headers: Headers) {
  const paystackSignature = headers.get("paystack-signature");
  if (paystackSignature !== null) {
    const secret = cleanEnv(process.env.PAYSTACK_WEBHOOK_SECRET);
    if (!secret) return false;

    let timestamp: number | null = null;
    const signatures: string[] = [];
    for (const part of paystackSignature.split(/[,;]/)) {
      const separator = part.indexOf("=");
      if (separator < 0) continue;

      const key = part.slice(0, separator).trim().toLowerCase();
      const value = part.slice(separator + 1).trim();
      if (key === "t") {
        if (timestamp !== null || !/^\d+$/.test(value)) return false;
        timestamp = Number(value);
        if (!Number.isSafeInteger(timestamp)) return false;
      } else if (key === "v1") {
        const keyIdSeparator = value.indexOf(":");
        if (keyIdSeparator < 0) continue;
        const keyId = value.slice(0, keyIdSeparator);
        const signature = value.slice(keyIdSeparator + 1);
        if (/^whk_[a-zA-Z0-9_-]+$/.test(keyId) && /^[a-f0-9]{128}$/.test(signature)) {
          signatures.push(signature);
        }
      }
    }

    if (timestamp === null || signatures.length === 0) return false;
    if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > 300) return false;

    const expected = createHmac("sha512", secret)
      .update(String(timestamp))
      .update(".")
      .update(rawBody)
      .digest();
    return signatures.some((signature) => matchesSha512Signature(expected, signature));
  }

  const legacySignature = headers.get("x-paystack-signature");
  const secretKey = cleanEnv(process.env.PAYSTACK_SECRET_KEY);
  if (!legacySignature || !secretKey) return false;

  const expected = createHmac("sha512", secretKey).update(rawBody).digest();
  return matchesSha512Signature(expected, legacySignature.trim());
}
