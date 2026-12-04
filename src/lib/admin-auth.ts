import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "fhm_admin_session";

function getAdminKey(): string {
  return process.env.ADMIN_ACCESS_KEY || "FlyHighAdmin@2026";
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "fhm-cinematic-studio-session-secret-2026"
  );
}

function signToken(payload: string): string {
  const hmac = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${hmac}`;
}

export function verifyAccessKey(input: string): boolean {
  const expected = Buffer.from(getAdminKey(), "utf-8");
  const actual = Buffer.from(input, "utf-8");
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function createAdminSessionToken(): string {
  const issuedAt = Date.now().toString();
  return signToken(issuedAt);
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;
  const expectedToken = signToken(payload);
  const expectedBuf = Buffer.from(expectedToken, "utf-8");
  const actualBuf = Buffer.from(token, "utf-8");
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
