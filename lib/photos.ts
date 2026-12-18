import { existsSync, readFileSync } from "fs";
import path from "path";
import type { CatKey } from "./types";

export interface Photo {
  src: string;
  alt: string;
  credit: string;
  href?: string;
  hd?: boolean;
}

/** Built-in freely licensed photos (CC0 / CC BY / CC BY-SA). Low-res: used only in small cards. */
export const PHOTOS: Record<string, Photo> = {
  cook: { src: "/photos/cook.jpg", alt: "A cook working over steaming pots in a busy restaurant kitchen", credit: "Timur Saglambilek · CC0", href: "https://stocksnap.io/photo/food-cook-1CB40GCIFG" },
  chef: { src: "/photos/chef.jpg", alt: "Chefs plating dishes on the pass of a restaurant kitchen", credit: "Michael Browning · CC0", href: "https://stocksnap.io/photo/restaurant-kitchen-0HCMIT272C" },
  prep: { src: "/photos/prep.jpg", alt: "Chopped herbs and a chef's knife on a wooden board", credit: "Krzysztof Puszczyński · CC0", href: "https://stocksnap.io/photo/cuttingboard-knife-LCJJH18ZNI" },
  barista: { src: "/photos/barista.jpg", alt: "A barista pouring water over pour-over coffee", credit: "Burst · CC0", href: "https://stocksnap.io/photo/barista-pouring-MD4L58LL1E" },
  espresso: { src: "/photos/cafe.jpg", alt: "Hands working an espresso machine in a café", credit: "Malidate Van · CC0", href: "https://stocksnap.io/photo/barista-coffee-ZCW5B7GXFY" },
  tandoor: { src: "/photos/tandoor.jpg", alt: "A chef in a white hat working at a tandoor oven", credit: "Quadell · CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:Tandoor_chef_2.jpg" },
  naan: { src: "/photos/naan.jpg", alt: "Naan being pulled out of a hot tandoor", credit: "Ravi Dwivedi · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Naan_Flatbread_inside_Tandoor_03.jpg" },
  barber: { src: "/photos/barber.jpg", alt: "A barber cutting a customer's hair in a small Indian barber shop", credit: "Vaikoovery · CC BY 3.0", href: "https://commons.wikimedia.org/wiki/File:A_Barber_Shop_in_Koovery.jpg" },
};

/**
 * Drop-in high-res photos: put files in public/photos/hd/ named after a slot
 * (e.g. zoom.jpg, chef.webp). They automatically replace the built-in art.
 * Optional public/photos/hd/credits.json: { "chef": "Name · Unsplash" }.
 */
const HD_DIR = path.join(process.cwd(), "public", "photos", "hd");
const EXTS = [".webp", ".jpg", ".jpeg", ".png", ".avif"];

export const HD_SLOTS: Record<string, string> = {
  zoom: "Full-screen kitchen shot (landscape, 2400px+): busy Indian restaurant kitchen, steam, cooks",
  chef: "Chef at a tandoor or stove",
  barista: "Barista making coffee",
  salon: "Hair stylist or barber at work",
  supermart: "Supermarket billing counter or aisles",
  maid: "Home help cleaning or cooking",
  electronics: "Electronics store floor staff",
  delivery: "Delivery rider on a scooter",
  warehouse: "Warehouse packing",
  waiter: "Server or waiter at a restaurant",
  counter: "Chai or snack counter staff",
  sales: "Field sales rep or promoter",
  security: "Security guard at a gate",
};

function readCredits(): Record<string, string> {
  try {
    return JSON.parse(readFileSync(path.join(HD_DIR, "credits.json"), "utf8"));
  } catch {
    return {};
  }
}

export function hdPhoto(slot: string): Photo | null {
  for (const ext of EXTS) {
    if (existsSync(path.join(HD_DIR, slot + ext))) {
      return { src: `/photos/hd/${slot}${ext}`, alt: HD_SLOTS[slot] ?? slot, credit: readCredits()[slot] ?? "", hd: true };
    }
  }
  return null;
}

/**
 * Cards for the sideways gallery, mixed across kinds of work (not just food).
 * Each card shows an illustrated scene; a dropped-in HD photo for its slot replaces it.
 */
export type SceneKey =
  | "salon" | "supermart" | "delivery" | "chef" | "maid" | "electronics"
  | "warehouse" | "barista" | "security" | "sales" | "waiter" | "counter";

const GALLERY_DEF: { cat: CatKey; title: string; line: string; scene: SceneKey }[] = [
  { cat: "salon", title: "Stylists & barbers", line: "Cuts, colour, bridal season", scene: "salon" },
  { cat: "supermart", title: "Supermart billing", line: "Counters, shelves, night stock", scene: "supermart" },
  { cat: "delivery", title: "Riders", line: "Pick your own hours", scene: "delivery" },
  { cat: "restaurant", title: "Tandoor chefs", line: "Naan, kebabs, tikka", scene: "chef" },
  { cat: "maid", title: "Home help", line: "Cleaning, cooking, care", scene: "maid" },
  { cat: "electronics", title: "Store floor", line: "Phones, TVs, demo days", scene: "electronics" },
  { cat: "warehouse", title: "Warehouse", line: "Pick, pack, sale week", scene: "warehouse" },
  { cat: "cafe", title: "Baristas", line: "Pour, steam, smile", scene: "barista" },
  { cat: "security", title: "Security", line: "Gates, patrols, nights", scene: "security" },
  { cat: "sales", title: "Field sales", line: "Signups, demos, bonuses", scene: "sales" },
  { cat: "restaurant", title: "Servers", line: "Tables, tips, weekends", scene: "waiter" },
  { cat: "cafe", title: "Counter staff", line: "Chai, snacks, takeaway rush", scene: "counter" },
];

export function galleryCards() {
  return GALLERY_DEF.map((g) => ({ ...g, photo: hdPhoto(g.scene) }));
}

/** Gen Z / Squad page photos (Wikimedia Commons, CC BY / CC BY-SA). */
export const GENZ_PHOTOS = {
  hero: { src: "/photos/genz/beachplease.jpg", alt: "A festival crowd under purple and yellow stage lights at Beach Please", credit: "PinkBeachPlanet · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Beach-Please-2022-crowd-stage-lights-night-performance.jpg" },
  crowd: { src: "/photos/genz/crowd.jpg", alt: "A packed stadium concert with giant screens and light towers", credit: "Shixart1985 · CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:A_large_crowd_enjoys_a_music_concert_illuminated_by_colorful_lights_and_a_stunning_stage_display.jpg" },
  festival: { src: "/photos/genz/festival.jpg", alt: "A glowing festival main stage seen over the crowd", credit: "PinkBeachPlanet · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Beach-Please-2023-nle-choppa.jpg" },
  stage: { src: "/photos/genz/stage.jpg", alt: "Musicians on stage under green lights", credit: "Shixart1985 · CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:Live_music_performance_with_vibrant_lights_at_an_outdoor_concert_during_the_evening.jpg" },
  band: { src: "/photos/genz/band.jpg", alt: "A live band playing to a crowd at night", credit: "Shixart1985 · CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:Live_band_performance_at_an_outdoor_concert_with_lights_and_energetic_crowd_during_nighttime.jpg" },
} satisfies Record<string, Photo>;
