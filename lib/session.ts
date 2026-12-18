import { cookies } from "next/headers";
import { randomUUID } from "crypto";

const COOKIE = "dash_sid";

/** Read-only: safe in server components. Returns null for first-time visitors. */
export async function getSid(): Promise<string | null> {
  return (await cookies()).get(COOKIE)?.value ?? null;
}

/** Only call from Server Actions — creates the anonymous session on first write. */
export async function ensureSid(): Promise<string> {
  const jar = await cookies();
  const existing = jar.get(COOKIE)?.value;
  if (existing) return existing;
  const sid = randomUUID();
  jar.set({ name: COOKIE, value: sid, httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 365 });
  return sid;
}
