// API layer — all backend actor calls go here.
// Since backend.d.ts shows an empty interface, we keep this as a typed
// stub that falls back gracefully. All primary data is managed in Zustand stores.

import { useAuthStore } from "../store/authStore";
import { useChatStore } from "../store/chatStore";
import type { RideResult } from "../types";
import {
  calcDistanceKm,
  calcRideCostINR,
  generateStrangers,
} from "./utils-app";

export async function searchRideApi(
  from: string,
  to: string,
): Promise<RideResult> {
  await new Promise((r) => setTimeout(r, 600)); // simulate network
  const distanceKm = calcDistanceKm(from, to);
  const estimatedCostINR = calcRideCostINR(distanceKm);
  const strangers = generateStrangers(from, to, 7);
  return { from, to, distanceKm, estimatedCostINR, strangers };
}

export async function connectStrangerApi(_strangerId: string): Promise<void> {
  await new Promise((r) => setTimeout(r, 400));
  // Connection is handled in stores — this is the async "handshake"
}

export async function sendMessageApi(
  _matchId: string,
  _text: string,
): Promise<void> {
  await new Promise((r) => setTimeout(r, 100));
}

const BOT_RESPONSES: Record<string, string> = {
  default:
    "I'm Sathi Bot! I can help you with finding rides, connecting with fellow travelers, and using Sathi Ride features. What would you like to know?",
  ride: "To find a ride: enter your starting location and destination in the search fields on the home page, then click 'Find Sathi'. You'll see the distance, estimated cost, and nearby strangers heading your way!",
  connect:
    "To connect with a stranger: click the 'Connect' button on any stranger's profile card. Once connected, you can chat and even share phone numbers to coordinate your ride.",
  cost: "Ride cost is calculated based on distance and petrol pricing. The base fare is ₹20 plus ₹4.50 per km. Sharing makes it much more affordable!",
  chat: "After matching with someone, a chat window opens where you can communicate, share your exact location, or exchange contact details for coordination.",
  help: "You can: 1) Find a ride by entering locations, 2) Connect with strangers heading the same way, 3) Chat with your match, 4) Toggle dark mode from your profile menu. Anything specific you need help with?",
  register:
    "To register: go to the sign-up page, enter your first name, gender, email, and password. Your profile is saved securely.",
  safety:
    "Safety is our priority! Always check ratings and reviews before connecting. You can also share your trip details with a trusted contact.",
  profile:
    "To edit your profile: click your avatar in the top-right corner of the header to open the settings menu. You can change your photo, name, and toggle dark mode.",
};

function matchIntent(text: string): string {
  const t = text.toLowerCase();
  if (t.match(/\brid(e|ing)\b/)) return "ride";
  if (t.match(/\bconnect\b|\bmatch\b/)) return "connect";
  if (t.match(/\bcost\b|\bprice\b|\bfar(e|es)\b|\bmoney\b/)) return "cost";
  if (t.match(/\bchat\b|\bmessag(e|ing)\b/)) return "chat";
  if (t.match(/\bregist(er|ration)\b|\bsign\s*up\b/)) return "register";
  if (t.match(/\bsafe(ty)?\b/)) return "safety";
  if (t.match(/\bprofil(e)?\b|\bavatar\b|\bpicture\b/)) return "profile";
  if (t.match(/\bhelp\b|\bhow\b/)) return "help";
  return "default";
}

export function getBotResponse(userMessage: string): string {
  const intent = matchIntent(userMessage);
  return BOT_RESPONSES[intent] ?? BOT_RESPONSES.default;
}
