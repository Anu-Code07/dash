export type CatKey =
  | "restaurant"
  | "maid"
  | "salon"
  | "cafe"
  | "electronics"
  | "supermart"
  | "sales"
  | "delivery"
  | "warehouse"
  | "security"
  | "events"
  | "creator";

export type PayUnit = "hour" | "day" | "month" | "gig";
/** Gen Z "Squad" modes: apply with friends, or apply with a portfolio. */
export type JobMode = "squad" | "creator";
export type Shift = "Morning" | "Evening" | "Night" | "Flexible";
export type JobType = "Gig" | "Part-time" | "Full-time";
export type AppStatus = "applied" | "shortlisted" | "hired" | "rejected";

export interface Job {
  id: string;
  ownerId: string; // session id of the employer who posted it ("seed" for demo data)
  title: string;
  employer: string;
  category: CatKey;
  area: string;
  city: string;
  pay: number;
  payUnit: PayUnit;
  shift: Shift;
  type: JobType;
  slots: number;
  about: string;
  requirements: string[];
  perks: string[];
  postedAt: string; // ISO
  open: boolean;
  mode?: JobMode;
  /** derived at read time: the posting business has been verified by ops */
  verified?: boolean;
  /** squad jobs: how many people per squad, including the applicant */
  squadSize?: number;
}

export interface Profile {
  name: string;
  phone: string;
  area: string;
  skills: CatKey[];
  languages: string[];
  availability: string[];
  about: string;
  updatedAt: string;
}

export interface Application {
  id: string;
  jobId: string;
  workerId: string;
  slot: string;
  note: string;
  status: AppStatus;
  squad?: { name: string; members: string[] };
  portfolio?: string;
  createdAt: string;
  updatedAt: string;
}

/** A business onboarded by the ops team. Its jobs are owned by `biz:<id>`. */
export interface Business {
  id: string;
  name: string;
  phone: string;
  area: string;
  category: CatKey;
  verified: boolean;
  /** secret for the owner's no-login manage link */
  key: string;
  createdAt: string;
}

export interface DB {
  version: 1;
  jobs: Job[];
  applications: Application[];
  profiles: Record<string, Profile>;
  businesses?: Business[];
}

export type ActionResult = { ok: true; id?: string; at?: number } | { ok: false; error: string } | null;
