import type { CatKey, Job, PayUnit } from "./types";

export const CATEGORIES: { key: CatKey; name: string; blurb: string; color: string }[] = [
  { key: "restaurant", name: "Restaurants", blurb: "Cooks, helpers, servers", color: "var(--pink)" },
  { key: "maid", name: "Home help", blurb: "Maids, cooks, nannies", color: "var(--yellow)" },
  { key: "salon", name: "Salons & spas", blurb: "Stylists, beauticians", color: "var(--purple)" },
  { key: "cafe", name: "Cafés", blurb: "Baristas, counter staff", color: "var(--lime)" },
  { key: "electronics", name: "Electronics", blurb: "Floor staff, demo promoters", color: "var(--yellow)" },
  { key: "supermart", name: "Supermarts", blurb: "DMart, Reliance Smart-style stores", color: "var(--lime)" },
  { key: "sales", name: "Sales reps", blurb: "Field sales, promoters", color: "var(--pink)" },
  { key: "delivery", name: "Delivery", blurb: "Bike & cycle riders", color: "var(--purple)" },
  { key: "warehouse", name: "Warehouse", blurb: "Packing, loading, picking", color: "var(--yellow)" },
  { key: "security", name: "Security", blurb: "Guards, watchmen", color: "var(--lime)" },
  { key: "events", name: "Events & fests", blurb: "Crew, ushers, weddings", color: "var(--pink)" },
  { key: "creator", name: "Creators", blurb: "Reels, photos, Insta", color: "var(--purple)" },
];

export const CAT = Object.fromEntries(CATEGORIES.map((c) => [c.key, c])) as Record<
  CatKey,
  (typeof CATEGORIES)[number]
>;

export const LANGUAGES = ["Hindi", "English", "Kannada", "Tamil", "Telugu", "Marathi", "Bengali", "Malayalam"];
export const AVAILABILITY = ["Mornings", "Evenings", "Nights", "Weekends", "Full day"];
export const SHIFTS = ["Morning", "Evening", "Night", "Flexible"] as const;
export const JOB_TYPES = ["Gig", "Part-time", "Full-time"] as const;

const UNIT_LABEL: Record<PayUnit, string> = { hour: "/hr", day: "/day", month: "/mo", gig: "/gig" };
export function formatPay(pay: number, unit: PayUnit) {
  return `₹${pay.toLocaleString("en-IN")}${UNIT_LABEL[unit]}`;
}
/** Rough per-day equivalent so "highest pay" sorts across units. */
export function dailyPay(j: Pick<Job, "pay" | "payUnit">) {
  return j.payUnit === "hour" ? j.pay * 8 : j.payUnit === "month" ? j.pay / 26 : j.pay;
}
/** Current time; a function so server components don't call Date.now() inline. */
export const nowMs = () => Date.now();

export function timeAgo(iso: string, now = Date.now()) {
  const m = Math.max(0, Math.round((now - new Date(iso).getTime()) / 60000));
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.round(h / 24)}d ago`;
}

type Seed = Omit<Job, "id" | "ownerId" | "postedAt" | "open" | "city"> & { minsAgo: number };

const SEED: Seed[] = [
  { title: "Kitchen helper", employer: "Spice Route Kitchen", category: "restaurant", area: "Indiranagar", pay: 650, payUnit: "day", shift: "Morning", type: "Gig", slots: 3, minsAgo: 12,
    about: "Busy lunch kitchen needs extra hands for prep, washing and plating during the weekday rush.", requirements: ["Can stand for long hours", "Basic hygiene know-how"], perks: ["Free lunch", "Same-day pay"] },
  { title: "Tandoor cook", employer: "Spice Route Kitchen", category: "restaurant", area: "Indiranagar", pay: 22000, payUnit: "month", shift: "Evening", type: "Full-time", slots: 1, minsAgo: 300,
    about: "Run the tandoor station for dinner service. Naan, kebabs, tikkas.", requirements: ["2+ years tandoor experience"], perks: ["Meals", "Weekly off", "Festival bonus"] },
  { title: "Weekend server", employer: "The Courtyard Diner", category: "restaurant", area: "Koramangala", pay: 160, payUnit: "hour", shift: "Evening", type: "Part-time", slots: 4, minsAgo: 45,
    about: "Take orders, serve tables and keep the floor moving on Fri–Sun nights.", requirements: ["Basic English or Kannada", "Friendly with guests"], perks: ["Tips shared daily", "Dinner"] },
  { title: "Daily house cleaning", employer: "Sparkle Home Services", category: "maid", area: "HSR Layout", pay: 5500, payUnit: "month", shift: "Morning", type: "Part-time", slots: 6, minsAgo: 20,
    about: "1.5 hours a day sweeping, mopping and dishes in 2BHK apartments near Sector 2.", requirements: ["Reliable timing", "References preferred"], perks: ["4 paid leaves a month", "Diwali bonus"] },
  { title: "Live-in cook & helper", employer: "Sparkle Home Services", category: "maid", area: "Whitefield", pay: 18000, payUnit: "month", shift: "Flexible", type: "Full-time", slots: 1, minsAgo: 900,
    about: "Family of four needs home-style North and South Indian cooking plus light housekeeping.", requirements: ["Cooking experience", "Hindi or Kannada"], perks: ["Room & food", "Sunday off"] },
  { title: "Hair stylist", employer: "Glow Studio Salon", category: "salon", area: "Jayanagar", pay: 24000, payUnit: "month", shift: "Flexible", type: "Full-time", slots: 2, minsAgo: 75,
    about: "Cuts, colour and blow-dries for a loyal neighbourhood crowd.", requirements: ["1+ year salon experience", "Own scissors kit a plus"], perks: ["Commission on services", "Product training"] },
  { title: "Bridal makeup assistant", employer: "Glow Studio Salon", category: "salon", area: "Jayanagar", pay: 1200, payUnit: "day", shift: "Morning", type: "Gig", slots: 2, minsAgo: 160,
    about: "Wedding season! Assist the lead artist with prep, draping and touch-ups.", requirements: ["Basic makeup skills"], perks: ["Travel covered", "Same-day pay"] },
  { title: "Barista", employer: "Brew Lab Café", category: "cafe", area: "Koramangala", pay: 17000, payUnit: "month", shift: "Morning", type: "Full-time", slots: 2, minsAgo: 30,
    about: "Pull shots, steam milk and keep the morning queue happy. We'll train you.", requirements: ["Comfortable talking to customers"], perks: ["Free coffee forever", "Training"] },
  { title: "Counter staff", employer: "Chai Point Corner", category: "cafe", area: "MG Road", pay: 140, payUnit: "hour", shift: "Evening", type: "Part-time", slots: 3, minsAgo: 95,
    about: "Billing, packing takeaway and restocking snacks during the 5–10pm rush.", requirements: ["Basic phone/billing app use"], perks: ["Snacks", "Weekly pay"] },
  { title: "Floor sales associate", employer: "Volt Electronics", category: "electronics", area: "Marathahalli", pay: 18000, payUnit: "month", shift: "Flexible", type: "Full-time", slots: 3, minsAgo: 55,
    about: "Help customers pick phones, TVs and laptops. Incentive on every sale.", requirements: ["Interest in gadgets", "Hindi + English"], perks: ["Sales incentives", "PF & ESI"] },
  { title: "Weekend demo promoter", employer: "Volt Electronics", category: "electronics", area: "Marathahalli", pay: 900, payUnit: "day", shift: "Flexible", type: "Gig", slots: 5, minsAgo: 200,
    about: "Demo the new smart TV range at the store entrance on Saturday and Sunday.", requirements: ["Confident speaker"], perks: ["Lunch", "Bonus per lead"] },
  { title: "Billing cashier", employer: "FreshCart Hypermarket", category: "supermart", area: "BTM Layout", pay: 16000, payUnit: "month", shift: "Evening", type: "Full-time", slots: 4, minsAgo: 15,
    about: "Run a billing counter at a big-format supermarket. POS training provided.", requirements: ["12th pass", "Good with numbers"], perks: ["PF & ESI", "Staff discount"] },
  { title: "Shelf stacker (night)", employer: "FreshCart Hypermarket", category: "supermart", area: "BTM Layout", pay: 700, payUnit: "day", shift: "Night", type: "Gig", slots: 8, minsAgo: 40,
    about: "Restock aisles and do stock counts after closing. 10pm–6am.", requirements: ["Can lift up to 15kg"], perks: ["Night allowance", "Cab drop"] },
  { title: "Field sales rep — broadband", employer: "LinkUp Fibre", category: "sales", area: "Electronic City", pay: 800, payUnit: "day", shift: "Morning", type: "Gig", slots: 10, minsAgo: 65,
    about: "Visit apartments and sign up new broadband customers. Big per-signup bonus.", requirements: ["Own two-wheeler", "Smartphone"], perks: ["Petrol allowance", "₹300 per signup"] },
  { title: "Delivery rider", employer: "QuickDrop", category: "delivery", area: "Bellandur", pay: 110, payUnit: "hour", shift: "Flexible", type: "Gig", slots: 15, minsAgo: 8,
    about: "Deliver groceries within 3 km. Pick your own hours.", requirements: ["Two-wheeler + licence", "Android phone"], perks: ["Weekly payout", "Accident insurance"] },
  { title: "Packing associate", employer: "BoxBox Fulfilment", category: "warehouse", area: "Hoskote", pay: 720, payUnit: "day", shift: "Night", type: "Gig", slots: 20, minsAgo: 120,
    about: "Pick, pack and label e-commerce orders during sale week.", requirements: ["10th pass", "Can stand 8 hrs"], perks: ["Free bus from KR Puram", "Meals"] },
  { title: "Security guard", employer: "SafeNest Security", category: "security", area: "Hebbal", pay: 16500, payUnit: "month", shift: "Night", type: "Full-time", slots: 3, minsAgo: 400,
    about: "Gate duty at a residential complex. Visitor log and patrols.", requirements: ["Ex-service or 1 yr experience preferred"], perks: ["Uniform", "PF & ESI"] },
  { title: "Fest crew: college fest weekend", employer: "Neon Nights Events", category: "events", area: "Koramangala", pay: 1200, payUnit: "day", shift: "Evening", type: "Gig", slots: 3, minsAgo: 10, mode: "squad", squadSize: 4,
    about: "Run entry, wristbands and stage crew for a 2-day college fest. Come as a squad of 4, we keep squads together all weekend.", requirements: ["Squad of 4", "18+", "Both evenings"], perks: ["Free fest passes", "Dinner", "Same-day UPI"] },
  { title: "Wedding catering crew", employer: "Shaadi Squad Caterers", category: "events", area: "Whitefield", pay: 1000, payUnit: "day", shift: "Evening", type: "Gig", slots: 4, minsAgo: 50, mode: "squad", squadSize: 5,
    about: "Serve starters and run the live counters at a 600-guest sangeet. Uniform provided.", requirements: ["Squad of 5", "Black trousers"], perks: ["Dinner", "Cab drop after 11pm"] },
  { title: "Concert usher team", employer: "Neon Nights Events", category: "events", area: "Hebbal", pay: 1100, payUnit: "day", shift: "Evening", type: "Gig", slots: 5, minsAgo: 140, mode: "squad", squadSize: 3,
    about: "Seat guests and manage queues at an arena concert. You might catch the encore.", requirements: ["Squad of 3", "Comfortable with crowds"], perks: ["Watch the show", "Merch discount"] },
  { title: "Sale-week floor team", employer: "Urban Threads", category: "supermart", area: "Commercial Street", pay: 800, payUnit: "day", shift: "Flexible", type: "Gig", slots: 2, minsAgo: 35, mode: "squad", squadSize: 3,
    about: "End-of-season sale. Your squad runs one floor: folding, trial rooms and billing queues.", requirements: ["Squad of 3", "Sat + Sun"], perks: ["30% staff discount", "Lunch"] },
  { title: "3 reels for our café", employer: "Brew Lab Café", category: "creator", area: "Koramangala", pay: 1500, payUnit: "gig", shift: "Flexible", type: "Gig", slots: 1, minsAgo: 18, mode: "creator",
    about: "Shoot and edit 3 Instagram reels: latte art, the new cold brew, and a morning-rush vibe reel. Drinks on us while you shoot.", requirements: ["Show us 2 reels you've made", "Phone with a decent camera"], perks: ["Credit on our page", "Free coffee"] },
  { title: "Menu photo shoot", employer: "Spice Route Kitchen", category: "creator", area: "Indiranagar", pay: 2000, payUnit: "gig", shift: "Morning", type: "Gig", slots: 1, minsAgo: 90, mode: "creator",
    about: "Photograph 20 dishes for our new menu and Zomato listing. We cook, you shoot.", requirements: ["Food or product photos in your portfolio"], perks: ["Lunch", "Tag on every post"] },
  { title: "Run our Instagram for a month", employer: "Glow Studio Salon", category: "creator", area: "Jayanagar", pay: 6000, payUnit: "month", shift: "Flexible", type: "Part-time", slots: 1, minsAgo: 260, mode: "creator",
    about: "4 posts and 8 stories a week: transformations, bridal looks, offers. We'll send content, you make it pop.", requirements: ["An account you've grown", "Canva / CapCut"], perks: ["Free haircut", "Performance bonus"] },
  { title: "Unboxing reels: new phones", employer: "Volt Electronics", category: "creator", area: "Marathahalli", pay: 1200, payUnit: "gig", shift: "Flexible", type: "Gig", slots: 2, minsAgo: 70, mode: "creator",
    about: "Film 2 unboxing and first-impression reels in-store. Be yourself on camera.", requirements: ["On-camera confidence", "Link to a reel"], perks: ["Store discount"] },
  { title: "Store helper", employer: "Urban Threads", category: "supermart", area: "Commercial Street", pay: 600, payUnit: "day", shift: "Morning", type: "Gig", slots: 2, minsAgo: 230,
    about: "Fold, tag and arrange stock for the end-of-season sale.", requirements: ["None — we'll show you"], perks: ["Staff discount", "Same-day pay"] },
];

export function seedJobs(now = Date.now()): Job[] {
  return SEED.map(({ minsAgo, ...s }, i) => ({
    ...s,
    id: `seed-${i + 1}`,
    ownerId: "seed",
    city: "Bengaluru",
    open: true,
    postedAt: new Date(now - minsAgo * 60000).toISOString(),
  }));
}
