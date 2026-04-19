import { create } from "zustand";
import { persist } from "zustand/middleware";
import { uid } from "../lib/utils-app";
import type { Match, Message } from "../types";

interface ChatState {
  matches: Match[];
  messages: Record<string, Message[]>; // keyed by matchId
  addMatch: (match: Omit<Match, "id" | "createdAt">) => Match;
  sendMessage: (matchId: string, senderId: string, text: string) => Message;
  loadMessages: (matchId: string) => Message[];
  getMatch: (matchId: string) => Match | undefined;
  getMatchByPartner: (partnerId: string) => Match | undefined;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      matches: [],
      messages: {},

      addMatch: (data) => {
        const existing = get().matches.find(
          (m) => m.partnerId === data.partnerId,
        );
        if (existing) return existing;
        const match: Match = {
          ...data,
          id: uid(),
          createdAt: Date.now(),
        };
        set((s) => ({ matches: [match, ...s.matches] }));
        return match;
      },

      sendMessage: (matchId, senderId, text) => {
        const msg: Message = {
          id: uid(),
          matchId,
          senderId,
          text,
          createdAt: Date.now(),
        };
        set((s) => ({
          messages: {
            ...s.messages,
            [matchId]: [...(s.messages[matchId] ?? []), msg],
          },
          matches: s.matches.map((m) =>
            m.id === matchId
              ? { ...m, lastMessage: text, lastMessageAt: msg.createdAt }
              : m,
          ),
        }));
        return msg;
      },

      loadMessages: (matchId) => {
        return get().messages[matchId] ?? [];
      },

      getMatch: (matchId) => get().matches.find((m) => m.id === matchId),

      getMatchByPartner: (partnerId) =>
        get().matches.find((m) => m.partnerId === partnerId),
    }),
    {
      name: "sathi_chat",
    },
  ),
);
