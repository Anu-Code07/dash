import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "dash_ops";
// Set OPS_PASSCODE in .env.local. Without it the ops panel stays locked.
const token = () => {
  const pass = process.env.OPS_PASSCODE;
  return pass ? createHash("sha256").update(`dash-ops:${pass}`).digest("hex") : null;
};

export async function isOps(): Promise<boolean> {
  const want = token();
  const got = (await cookies()).get(COOKIE)?.value;
  if (!want || !got || got.length !== want.length) return false;
  return timingSafeEqual(Buffer.from(got), Buffer.from(want));
}

export async function opsLogin(passcode: string): Promise<boolean> {
  const pass = process.env.OPS_PASSCODE;
  if (!pass || passcode.length !== pass.length || !timingSafeEqual(Buffer.from(passcode), Buffer.from(pass))) return false;
  (await cookies()).set({ name: COOKIE, value: token()!, httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30 });
  return true;
}

export async function opsLogout() {
  (await cookies()).delete(COOKIE);
}
