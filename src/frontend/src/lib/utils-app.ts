import type { Gender, StrangerProfile } from "../types";

// Haversine formula for distance in km between two lat/lng pairs
function haversine(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Simulated geocode: hash a string to a lat/lng pair in India
function hashToLatLng(str: string): [number, number] {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  const lat = 12.9 + ((h % 500) / 500) * 2.5; // 12.9 – 15.4
  const lng = 77.4 + (((h >> 8) % 500) / 500) * 2.5; // 77.4 – 79.9
  return [lat, lng];
}

// Simple string hash for seeded distance simulation
function hashStr(str: string): number {
  let h = 5381;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function calcDistanceKm(from: string, to: string): number {
  if (!from.trim() || !to.trim()) return 0;
  const key = `${from}|${to}`.toLowerCase().trim();
  const seed = hashStr(key);

  // Use haversine for a raw baseline, but clamp to realistic city range
  const [lat1, lng1] = hashToLatLng(from.toLowerCase());
  const [lat2, lng2] = hashToLatLng(to.toLowerCase());
  const rawKm = haversine(lat1, lng1, lat2, lng2);

  // rawKm is typically 0–350 km across the hash space.
  // Map it to sensible buckets: 0–5 → 2–15 km (intra-city), 5–40 → 15–50 km, 40+ → 50–500 km
  let dist: number;
  if (rawKm < 5) {
    // Short intra-city route: 2–15 km
    dist = 2 + (seed % 130) / 10;
  } else if (rawKm < 40) {
    // Medium inter-area: 15–50 km
    dist = 15 + (seed % 350) / 10;
  } else {
    // Long city-to-city: 50–500 km
    dist = 50 + (seed % 4500) / 10;
  }

  return Math.round(dist * 10) / 10;
}

const PETROL_RATE_PER_KM = 4.5; // ₹ per km (shared)

export function calcRideCostINR(distanceKm: number): number {
  const base = 20;
  return Math.round(base + distanceKm * PETROL_RATE_PER_KM);
}

export function avatarUrlByGender(gender: Gender, seed?: string): string {
  const s = seed ?? Math.random().toString(36).slice(2);
  if (gender === "female") {
    return `https://api.dicebear.com/8.x/avataaars/svg?seed=${s}&gender=female&facialHairProbability=0`;
  }
  if (gender === "male") {
    return `https://api.dicebear.com/8.x/avataaars/svg?seed=${s}&gender=male`;
  }
  return `https://api.dicebear.com/8.x/fun-emoji/svg?seed=${s}`;
}

const MALE_NAMES = [
  "Arjun Kumar",
  "Rohit Sharma",
  "Rajan Verma",
  "Karan Mehta",
  "Rahul Nair",
  "Aditya Singh",
  "Siddharth Rao",
  "Vikram Gupta",
];
const FEMALE_NAMES = [
  "Ananya Patel",
  "Divya Krishnan",
  "Riya Joshi",
  "Sneha Iyer",
  "Pooja Reddy",
  "Kavitha Bhat",
  "Neha Malhotra",
  "Priyanka Pandey",
];
const OTHER_NAMES = [
  "Alex Sharma",
  "Jordan Nair",
  "Casey Verma",
  "Morgan Singh",
];

const TAGS = [
  "Nearby Rider",
  "Traveling Same Route",
  "Going Your Way",
  "Same Direction",
  "Route Buddy",
  "Fellow Commuter",
];

export function generateStrangers(
  from: string,
  to: string,
  count = 7,
): StrangerProfile[] {
  const seed = (from + to).toLowerCase();
  let seedH = hashStr(seed);

  // Deterministic shuffle via seeded LCG
  function nextH(): number {
    seedH = (seedH * 1664525 + 1013904223) >>> 0;
    return seedH;
  }

  function shuffleArr<T>(arr: T[]): T[] {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = nextH() % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const shuffledMale = shuffleArr(MALE_NAMES);
  const shuffledFemale = shuffleArr(FEMALE_NAMES);
  const shuffledOther = shuffleArr(OTHER_NAMES);
  const counters = { male: 0, female: 0, other: 0 };

  const profiles: StrangerProfile[] = [];
  for (let i = 0; i < count; i++) {
    const h = nextH();
    const genderRoll = h % 3;
    const gender: Gender =
      genderRoll === 0 ? "male" : genderRoll === 1 ? "female" : "other";
    let name: string;
    if (gender === "male") {
      name = shuffledMale[counters.male % shuffledMale.length];
      counters.male++;
    } else if (gender === "female") {
      name = shuffledFemale[counters.female % shuffledFemale.length];
      counters.female++;
    } else {
      name = shuffledOther[counters.other % shuffledOther.length];
      counters.other++;
    }
    const avatarSeed = `${name}${i}`;
    profiles.push({
      id: `stranger_${i}_${h}`,
      name,
      gender,
      avatarUrl: avatarUrlByGender(gender, avatarSeed),
      tag: TAGS[(h + i) % TAGS.length],
      distance: `${(0.3 + (h % 20) / 10).toFixed(1)} km away`,
      rating: 3.5 + (h % 15) / 10,
      ridesCount: 5 + (h % 45),
      isConnected: false,
    });
  }
  return profiles;
}

export function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function hashPassword(password: string): string {
  // Simple deterministic hash for demo — NOT production-safe
  let h = 5381;
  for (let i = 0; i < password.length; i++) {
    h = ((h << 5) + h + password.charCodeAt(i)) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

export function formatTime(ts: number): string {
  const d = new Date(ts);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  if (diffMs < 60000) return "just now";
  if (diffMs < 3600000) return `${Math.floor(diffMs / 60000)}m ago`;
  if (diffMs < 86400000) return `${Math.floor(diffMs / 3600000)}h ago`;
  return d.toLocaleDateString();
}
