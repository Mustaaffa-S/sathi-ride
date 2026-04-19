export type Gender = "male" | "female" | "other" | "prefer_not_to_say";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  email: string;
  passwordHash: string;
  avatarUrl: string | null;
  customAvatar: string | null;
  createdAt: number;
  isDeactivated: boolean;
}

export interface StrangerProfile {
  id: string;
  name: string;
  gender: Gender;
  avatarUrl: string;
  tag: string;
  distance: string;
  rating: number;
  ridesCount: number;
  isConnected: boolean;
}

export interface Match {
  id: string;
  partnerId: string;
  partnerName: string;
  partnerAvatar: string;
  partnerGender: Gender;
  from: string;
  to: string;
  createdAt: number;
  lastMessage?: string;
  lastMessageAt?: number;
}

export interface Message {
  id: string;
  matchId: string;
  senderId: string;
  text: string;
  createdAt: number;
}

export interface RideResult {
  from: string;
  to: string;
  distanceKm: number;
  estimatedCostINR: number;
  strangers: StrangerProfile[];
}

export interface BotMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  createdAt: number;
}
