"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isOps, opsLogin, opsLogout } from "@/lib/ops";
import * as db from "@/lib/db";
import { ensureSid } from "@/lib/session";
import { CATEGORIES, JOB_TYPES, SHIFTS } from "@/lib/catalog";
import type { ActionResult, AppStatus, CatKey, JobType, PayUnit, Shift } from "@/lib/types";

const str = (fd: FormData, k: string, max = 200) => String(fd.get(k) ?? "").trim().slice(0, max);
const list = (fd: FormData, k: string) => fd.getAll(k).map(String).filter(Boolean);
const PHONE = /^[6-9]\d{9}$/;
const fail = (error: string): ActionResult => ({ ok: false, error });

function cleanPhone(raw: string) {
  return raw.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
}

/** Who is acting on employer things: a business (ops or the owner's link) or this browser session. */
async function ownerFor(fd: FormData): Promise<string> {
  const bizId = str(fd, "bizId", 40);
  if (bizId) {
    if (!(await isOps())) throw new Error("Ops login required");
    return db.bizOwner(bizId);
  }
  const bizKey = str(fd, "bizKey", 64);
  if (bizKey) {
    const biz = await db.getBusinessByKey(bizKey);
    if (!biz) throw new Error("This manage link is no longer valid");
    return db.bizOwner(biz.id);
  }
  return ensureSid();
}

export async function saveProfileAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const name = str(fd, "name", 60);
  const phone = cleanPhone(str(fd, "phone", 20));
  if (name.length < 2) return fail("Tell us your name");
  if (!PHONE.test(phone)) return fail("Enter a 10-digit Indian mobile number");
  const sid = await ensureSid();
  const keys = new Set(CATEGORIES.map((c) => c.key));
  await db.saveProfile(sid, {
    name,
    phone,
    area: str(fd, "area", 60),
    about: str(fd, "about", 280),
    skills: list(fd, "skills").filter((s): s is CatKey => keys.has(s as CatKey)),
    languages: list(fd, "languages").slice(0, 8),
    availability: list(fd, "availability").slice(0, 5),
  });
  revalidatePath("/", "layout");
  return { ok: true, at: Date.now() };
}

export async function applyAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const jobId = str(fd, "jobId", 40);
  const slot = str(fd, "slot", 40);
  if (!slot) return fail("Pick when you can start");
  const sid = await ensureSid();

  // First-time applicants give name + phone inline.
  if (fd.has("name")) {
    const res = await saveProfileAction(null, fd);
    if (!res?.ok) return res;
  } else if (!(await db.getProfile(sid))) {
    return fail("Add your name and phone first");
  }

  const job = await db.getJob(jobId);
  const extra: { squad?: { name: string; members: string[] }; portfolio?: string } = {};
  if (job?.mode === "squad") {
    const size = job.squadSize ?? 2;
    const name = str(fd, "squadName", 40);
    const members = str(fd, "members", 400).split("\n").map((m) => m.trim().slice(0, 40)).filter(Boolean);
    if (name.length < 2) return fail("Give your squad a name");
    if (members.length !== size - 1) return fail(`Add exactly ${size - 1} friend${size - 1 === 1 ? "" : "s"} (squad of ${size})`);
    extra.squad = { name, members };
  }
  if (job?.mode === "creator") {
    const portfolio = str(fd, "portfolio", 200);
    if (!/^(https?:\/\/\S+|@[\w.]{2,30})$/i.test(portfolio)) return fail("Add a reel link (https://…) or your @handle");
    extra.portfolio = portfolio;
  }

  try {
    await db.createApplication(sid, jobId, slot, str(fd, "note", 140), extra);
  } catch (e) {
    return fail((e as Error).message);
  }
  revalidatePath("/", "layout");
  return { ok: true, at: Date.now() };
}

export async function withdrawAction(fd: FormData) {
  const sid = await ensureSid();
  await db.withdrawApplication(sid, str(fd, "appId", 40));
  revalidatePath("/", "layout");
}

export async function postJobAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const title = str(fd, "title", 60);
  const employer = str(fd, "employer", 60);
  const category = str(fd, "category", 20) as CatKey;
  const area = str(fd, "area", 60);
  const pay = Number(str(fd, "pay", 10));
  const payUnit = str(fd, "payUnit", 10) as PayUnit;
  const shift = str(fd, "shift", 20) as Shift;
  const type = str(fd, "type", 20) as JobType;
  const slots = Math.max(1, Math.min(99, Number(str(fd, "slots", 3)) || 1));

  if (title.length < 3) return fail("Give the job a title");
  if (employer.length < 2) return fail("Add your business name");
  if (!CATEGORIES.some((c) => c.key === category)) return fail("Pick a category");
  if (!area) return fail("Where is the job?");
  if (!Number.isFinite(pay) || pay <= 0) return fail("Add the pay");
  if (!["hour", "day", "month"].includes(payUnit)) return fail("Pick a pay unit");
  if (!SHIFTS.includes(shift as (typeof SHIFTS)[number])) return fail("Pick a shift");
  if (!JOB_TYPES.includes(type as (typeof JOB_TYPES)[number])) return fail("Pick a job type");

  const lines = (k: string) =>
    str(fd, k, 600)
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 6);

  let owner: string;
  try {
    owner = await ownerFor(fd);
  } catch (e) {
    return fail((e as Error).message);
  }
  const job = await db.createJob(owner, {
    title, employer, category, area, city: "Bengaluru", pay: Math.round(pay), payUnit, shift, type, slots,
    about: str(fd, "about", 600) || `${title} at ${employer}.`,
    requirements: lines("requirements"),
    perks: lines("perks"),
  });
  revalidatePath("/", "layout");
  return { ok: true, id: job.id, at: Date.now() };
}

export async function setStatusAction(fd: FormData) {
  const owner = await ownerFor(fd);
  const status = str(fd, "status", 20) as AppStatus;
  if (!["applied", "shortlisted", "hired", "rejected"].includes(status)) return;
  await db.setApplicationStatus(owner, str(fd, "appId", 40), status);
  revalidatePath("/", "layout");
}

export async function toggleJobAction(fd: FormData) {
  const owner = await ownerFor(fd);
  await db.setJobOpen(owner, str(fd, "jobId", 40), fd.get("open") === "1");
  revalidatePath("/", "layout");
}

/* ── ops ── */
export async function opsLoginAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!process.env.OPS_PASSCODE) return fail("Set OPS_PASSCODE in .env.local, then restart the dev server");
  if (!(await opsLogin(str(fd, "passcode", 100)))) return fail("Wrong passcode");
  redirect("/ops");
}

export async function opsLogoutAction() {
  await opsLogout();
  redirect("/ops");
}

export async function createBusinessAction(_: ActionResult, fd: FormData): Promise<ActionResult> {
  if (!(await isOps())) return fail("Ops login required");
  const name = str(fd, "name", 60);
  const phone = cleanPhone(str(fd, "phone", 20));
  const category = str(fd, "category", 20) as CatKey;
  if (name.length < 2) return fail("Business name?");
  if (!PHONE.test(phone)) return fail("Owner's 10-digit mobile number");
  if (!CATEGORIES.some((c) => c.key === category)) return fail("Pick a category");
  const biz = await db.createBusiness({ name, phone, area: str(fd, "area", 60), category });
  revalidatePath("/ops");
  return { ok: true, id: biz.id, at: Date.now() };
}

export async function verifyBusinessAction(fd: FormData) {
  if (!(await isOps())) return;
  await db.setBusinessVerified(str(fd, "bizId", 40), fd.get("verified") === "1");
  revalidatePath("/", "layout");
}
