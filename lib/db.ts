/**
 * Local JSON-file "database". Every read/write in the app goes through this file,
 * so swapping in Postgres/Supabase later means re-implementing only these functions.
 */
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { seedJobs } from "./catalog";
import type { AppStatus, Application, Business, CatKey, DB, Job, Profile } from "./types";

const DIR = path.join(process.cwd(), "data");
const FILE = path.join(DIR, "db.json");

let seeding: Promise<void> | null = null;

async function read(): Promise<DB> {
  try {
    const db = JSON.parse(await fs.readFile(FILE, "utf8")) as DB;
    db.businesses ??= [];
    return db;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    // First run: seed once, even if several requests arrive together.
    seeding ??= persist({ version: 1, jobs: seedJobs(), applications: [], profiles: {} }).finally(() => (seeding = null));
    await seeding;
    const db = JSON.parse(await fs.readFile(FILE, "utf8")) as DB;
    db.businesses ??= [];
    return db;
  }
}

async function persist(db: DB) {
  await fs.mkdir(DIR, { recursive: true });
  const tmp = `${FILE}.${randomUUID()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db, null, 2));
  await fs.rename(tmp, FILE); // atomic swap so a crash never leaves half a file
}

// Serialise writes so two requests can't clobber each other.
let queue: Promise<unknown> = Promise.resolve();
function mutate<T>(fn: (db: DB) => T): Promise<T> {
  const run = queue.then(async () => {
    const db = await read();
    const result = fn(db);
    await persist(db);
    return result;
  });
  queue = run.catch(() => undefined);
  return run;
}
async function snapshot() {
  await queue;
  return read();
}

const newest = (a: { postedAt: string }, b: { postedAt: string }) => b.postedAt.localeCompare(a.postedAt);

/* ── jobs ── */
export const bizOwner = (bizId: string) => `biz:${bizId}`;

function withVerified(db: DB, j: Job): Job {
  const biz = j.ownerId.startsWith("biz:") ? db.businesses?.find((b) => bizOwner(b.id) === j.ownerId) : null;
  return { ...j, verified: !!biz?.verified };
}
export async function listJobs(): Promise<Job[]> {
  const db = await snapshot();
  return db.jobs.filter((j) => j.open).sort(newest).map((j) => withVerified(db, j));
}
export async function getJob(id: string): Promise<Job | null> {
  const db = await snapshot();
  const j = db.jobs.find((x) => x.id === id);
  return j ? withVerified(db, j) : null;
}
export function createJob(ownerId: string, input: Omit<Job, "id" | "ownerId" | "postedAt" | "open">) {
  return mutate((db) => {
    const job: Job = { ...input, id: randomUUID().slice(0, 8), ownerId, postedAt: new Date().toISOString(), open: true };
    db.jobs.push(job);
    return job;
  });
}
export function setJobOpen(ownerId: string, jobId: string, open: boolean) {
  return mutate((db) => {
    const job = db.jobs.find((j) => j.id === jobId && j.ownerId === ownerId);
    if (!job) throw new Error("Job not found");
    job.open = open;
  });
}

/* ── profiles ── */
export async function getProfile(sid: string): Promise<Profile | null> {
  return (await snapshot()).profiles[sid] ?? null;
}
export function saveProfile(sid: string, p: Omit<Profile, "updatedAt">) {
  return mutate((db) => {
    db.profiles[sid] = { ...p, updatedAt: new Date().toISOString() };
  });
}

/* ── applications ── */
export async function myApplications(sid: string) {
  const db = await snapshot();
  return db.applications
    .filter((a) => a.workerId === sid)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((a) => ({ app: a, job: db.jobs.find((j) => j.id === a.jobId) ?? null }));
}
export async function findApplication(sid: string, jobId: string): Promise<Application | null> {
  return (await snapshot()).applications.find((a) => a.workerId === sid && a.jobId === jobId) ?? null;
}
export function createApplication(
  sid: string,
  jobId: string,
  slot: string,
  note: string,
  extra: Pick<Application, "squad" | "portfolio"> = {},
) {
  return mutate((db) => {
    const job = db.jobs.find((j) => j.id === jobId);
    if (!job || !job.open) throw new Error("This job is no longer open");
    if (job.ownerId === sid) throw new Error("You posted this job, so you can't apply to it");
    if (db.applications.some((a) => a.workerId === sid && a.jobId === jobId)) throw new Error("You already applied");
    const now = new Date().toISOString();
    const app: Application = { id: randomUUID().slice(0, 8), jobId, workerId: sid, slot, note, ...extra, status: "applied", createdAt: now, updatedAt: now };
    db.applications.push(app);
    return app;
  });
}
export function withdrawApplication(sid: string, appId: string) {
  return mutate((db) => {
    db.applications = db.applications.filter((a) => !(a.id === appId && a.workerId === sid));
  });
}

/* ── employer side ── */
export async function employerBoard(ownerId: string) {
  const db = await snapshot();
  return db.jobs
    .filter((j) => j.ownerId === ownerId)
    .sort(newest)
    .map((job) => ({
      job,
      applicants: db.applications
        .filter((a) => a.jobId === job.id)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map((app) => ({ app, profile: db.profiles[app.workerId] ?? null })),
    }));
}
export function setApplicationStatus(ownerId: string, appId: string, status: AppStatus) {
  return mutate((db) => {
    const app = db.applications.find((a) => a.id === appId);
    const job = app && db.jobs.find((j) => j.id === app.jobId);
    if (!app || !job || job.ownerId !== ownerId) throw new Error("Not allowed");
    app.status = status;
    app.updatedAt = new Date().toISOString();
  });
}
export async function stats() {
  const db = await snapshot();
  return {
    openJobs: db.jobs.filter((j) => j.open).length,
    employers: new Set(db.jobs.map((j) => j.employer)).size,
    byCat: db.jobs.filter((j) => j.open).reduce<Record<string, number>>((m, j) => ((m[j.category] = (m[j.category] ?? 0) + 1), m), {}),
  };
}

/** Everything a worker has done, for the Wrapped card. */
export async function wrapped(sid: string) {
  const db = await snapshot();
  const apps = db.applications.filter((a) => a.workerId === sid);
  const withJob = apps.map((a) => ({ app: a, job: db.jobs.find((j) => j.id === a.jobId) ?? null }));
  const hired = withJob.filter((x) => x.app.status === "hired");
  const byCat: Record<string, number> = {};
  for (const h of hired) if (h.job) byCat[h.job.category] = (byCat[h.job.category] ?? 0) + 1;
  return {
    applied: apps.length,
    shortlisted: apps.filter((a) => a.status === "shortlisted").length,
    hired: hired.length,
    squads: apps.filter((a) => a.squad).length,
    creatorGigs: withJob.filter((x) => x.job?.mode === "creator").length,
    byCat,
    profile: db.profiles[sid] ?? null,
  };
}

/* ── businesses (ops-assisted onboarding) ── */
export async function listBusinesses(): Promise<Business[]> {
  return [...((await snapshot()).businesses ?? [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
export async function getBusiness(id: string): Promise<Business | null> {
  return (await snapshot()).businesses?.find((b) => b.id === id) ?? null;
}
export async function getBusinessByKey(key: string): Promise<Business | null> {
  if (!key) return null;
  return (await snapshot()).businesses?.find((b) => b.key === key) ?? null;
}
export function createBusiness(input: { name: string; phone: string; area: string; category: CatKey }) {
  return mutate((db) => {
    const biz: Business = { ...input, id: randomUUID().slice(0, 8), key: randomUUID().replace(/-/g, ""), verified: false, createdAt: new Date().toISOString() };
    (db.businesses ??= []).push(biz);
    return biz;
  });
}
export function setBusinessVerified(id: string, verified: boolean) {
  return mutate((db) => {
    const biz = db.businesses?.find((b) => b.id === id);
    if (!biz) throw new Error("Business not found");
    biz.verified = verified;
  });
}

/** Numbers that tell you whether the marketplace is working. */
export async function opsOverview(now = Date.now()) {
  const db = await snapshot();
  const appsFor = (jobId: string) => db.applications.filter((a) => a.jobId === jobId);
  const open = db.jobs.filter((j) => j.open);
  const filled = db.jobs.filter((j) => appsFor(j.id).some((a) => a.status === "hired"));
  const firstApplyMins = db.jobs
    .map((j) => {
      const first = appsFor(j.id).map((a) => a.createdAt).sort()[0];
      return first ? (new Date(first).getTime() - new Date(j.postedAt).getTime()) / 60000 : null;
    })
    .filter((m): m is number => m !== null && m >= 0);
  const businesses = (db.businesses ?? []).map((b) => {
    const jobs = db.jobs.filter((j) => j.ownerId === bizOwner(b.id));
    const apps = jobs.flatMap((j) => appsFor(j.id));
    return { biz: b, jobs: jobs.length, openJobs: jobs.filter((j) => j.open).length, applicants: apps.length, hired: apps.filter((a) => a.status === "hired").length };
  });
  return {
    openJobs: open.length,
    totalJobs: db.jobs.length,
    applications: db.applications.length,
    fillRate: db.jobs.length ? Math.round((filled.length / db.jobs.length) * 100) : 0,
    avgApplicants: open.length ? +(open.reduce((n, j) => n + appsFor(j.id).length, 0) / open.length).toFixed(1) : 0,
    medianFirstApplyMins: firstApplyMins.length ? Math.round(firstApplyMins.sort((a, b) => a - b)[Math.floor(firstApplyMins.length / 2)]) : null,
    // open shifts nobody has applied to after 3 hours
    needsAttention: open
      .filter((j) => appsFor(j.id).length === 0 && now - new Date(j.postedAt).getTime() > 3 * 3600_000)
      .sort(newest)
      .map((j) => withVerified(db, j)),
    businesses: businesses.sort((a, b) => b.biz.createdAt.localeCompare(a.biz.createdAt)),
  };
}
