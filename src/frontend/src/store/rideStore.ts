import { create } from "zustand";
import type { RideResult } from "../types";

interface RideState {
  currentRideResult: RideResult | null;
  setRideResult: (result: RideResult) => void;
  clearRideResult: () => void;
  updateStranger: (
    strangerId: string,
    updates: { isConnected: boolean },
  ) => void;
}

export const useRideStore = create<RideState>()((set) => ({
  currentRideResult: null,

  setRideResult: (result) => set({ currentRideResult: result }),

  clearRideResult: () => set({ currentRideResult: null }),

  updateStranger: (strangerId, updates) =>
    set((s) => {
      if (!s.currentRideResult) return s;
      return {
        currentRideResult: {
          ...s.currentRideResult,
          strangers: s.currentRideResult.strangers.map((str) =>
            str.id === strangerId ? { ...str, ...updates } : str,
          ),
        },
      };
    }),
}));
