import type { backendInterface, Gender, User, Match, Message, RideSearch, RideSearchResponse, StrangerProfile, BotQueryResponse, LoginResponse } from "../backend";

const sampleUser: User = {
  id: BigInt(1),
  createdAt: BigInt(Date.now()),
  isActive: true,
  email: "alex@example.com",
  avatarUrl: "",
  gender: "male" as unknown as Gender,
  firstName: "Alex",
};

const sampleRide: RideSearch = {
  id: BigInt(1),
  destination: "MG Road",
  userId: BigInt(1),
  startLoc: "Koramangala",
  createdAt: BigInt(Date.now()),
  distanceKm: 7.5,
  estimatedCost: 62,
};

const sampleStrangers: StrangerProfile[] = [
  { id: BigInt(2), tag: "Nearby Rider", name: "Priya Sharma", avatarUrl: "", gender: "female" as unknown as Gender },
  { id: BigInt(3), tag: "Traveling Same Route", name: "Rahul Singh", avatarUrl: "", gender: "male" as unknown as Gender },
  { id: BigInt(4), tag: "Nearby Rider", name: "Meena Iyer", avatarUrl: "", gender: "female" as unknown as Gender },
  { id: BigInt(5), tag: "Traveling Same Route", name: "Arjun Nair", avatarUrl: "", gender: "male" as unknown as Gender },
  { id: BigInt(6), tag: "Nearby Rider", name: "Sneha Patel", avatarUrl: "", gender: "female" as unknown as Gender },
  { id: BigInt(7), tag: "Traveling Same Route", name: "Vikram Das", avatarUrl: "", gender: "male" as unknown as Gender },
];

const sampleMatch: Match = {
  id: BigInt(1),
  createdAt: BigInt(Date.now()),
  rideId: BigInt(1),
  userId1: BigInt(1),
  userId2: BigInt(2),
};

const sampleMessage: Message = {
  id: BigInt(1),
  createdAt: BigInt(Date.now()),
  text: "Hey! Looks like we're going the same way!",
  receiverId: BigInt(2),
  senderId: BigInt(1),
};

export const mockBackend: backendInterface = {
  addBotEntry: async (_keyword: string, _answer: string) => undefined,
  connectStranger: async (_token, _strangerId, _rideId) => ({ __kind__: "ok", ok: sampleMatch }),
  deactivateAccount: async (_token) => ({ __kind__: "ok", ok: true }),
  deleteAccount: async (_token, _passwordHash) => ({ __kind__: "ok", ok: true }),
  getConversation: async (_token, _otherUserId) => [sampleMessage],
  getRide: async (_id) => sampleRide,
  getUserByEmail: async (_email) => sampleUser,
  getUserById: async (_id) => sampleUser,
  listMatches: async (_token) => [sampleMatch],
  login: async (_req) => ({
    __kind__: "ok",
    ok: { token: "mock-token-123", user: sampleUser } as LoginResponse,
  }),
  logout: async (_token) => undefined,
  queryBot: async (_input: string): Promise<BotQueryResponse> => ({
    answer: "Welcome to Sathi Ride! I can help you find rides and connect with fellow travelers. Try searching for a route to get started!",
  }),
  register: async (_req) => ({ __kind__: "ok", ok: sampleUser }),
  searchRide: async (_token, _req): Promise<{ __kind__: "ok"; ok: RideSearchResponse }> => ({
    __kind__: "ok",
    ok: { ride: sampleRide, strangers: sampleStrangers },
  }),
  sendMessage: async (_token, _req) => ({ __kind__: "ok", ok: sampleMessage }),
  updateProfile: async (_token, _req) => ({ __kind__: "ok", ok: sampleUser }),
};
