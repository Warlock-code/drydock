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

export function verifyPaystackSignature(rawBody: string, header: string | null) {
  const secret = cleanEnv(process.env.PAYSTACK_WEBHOOK_SECRET);
  if (!secret || !header) return false;

  const timestamp = header.match(/(?:^|[;,])\s*t=(\d+)(?:$|[;,])/i)?.[1];
  const versionedSignatures = [...header.matchAll(/(?:^|[;,])\s*v1=([a-f0-9]{128})(?=$|[;,])/gi)]
    .map((match) => match[1]);
  const signatures = versionedSignatures.length > 0
    ? versionedSignatures
    : /^[a-f0-9]{128}$/i.test(header.trim()) ? [header.trim()] : [];
  if (signatures.length === 0) return false;

  const signedBody = timestamp ? `${timestamp}.${rawBody}` : rawBody;
  const expected = createHmac("sha512", secret).update(signedBody).digest();

  return signatures.some((signature) => {
    const supplied = Buffer.from(signature, "hex");
    return supplied.length === expected.length && timingSafeEqual(supplied, expected);
  });
}
