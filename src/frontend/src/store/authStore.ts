import { create } from "zustand";
import { persist } from "zustand/middleware";
import { storageGet, storageRemove, storageSet } from "../lib/storage";
import { avatarUrlByGender, hashPassword, uid } from "../lib/utils-app";
import type { Gender, User } from "../types";

interface AuthState {
  currentUser: User | null;
  isLoggedIn: boolean;
  allUsers: User[];
  login: (
    email: string,
    password: string,
  ) => { success: boolean; error?: string };
  register: (data: {
    firstName: string;
    lastName: string;
    gender: Gender;
    email: string;
    password: string;
  }) => { success: boolean; error?: string };
  logout: () => void;
  updateProfile: (
    updates: Partial<
      Pick<
        User,
        "firstName" | "lastName" | "gender" | "avatarUrl" | "customAvatar"
      >
    >,
  ) => void;
  deleteAccount: (password: string) => { success: boolean; error?: string };
  deactivateAccount: () => void;
  reactivateAccount: () => void;
  setCustomAvatar: (dataUrl: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      isLoggedIn: false,
      allUsers: [],

      register: (data) => {
        const { allUsers } = get();
        if (
          allUsers.some(
            (u) => u.email.toLowerCase() === data.email.toLowerCase(),
          )
        ) {
          return {
            success: false,
            error: "An account with this email already exists.",
          };
        }
        const user: User = {
          id: uid(),
          firstName: data.firstName,
          lastName: data.lastName,
          gender: data.gender,
          email: data.email.toLowerCase(),
          passwordHash: hashPassword(data.password),
          avatarUrl: avatarUrlByGender(data.gender, data.firstName),
          customAvatar: null,
          createdAt: Date.now(),
          isDeactivated: false,
        };
        set((s) => ({
          allUsers: [...s.allUsers, user],
          currentUser: user,
          isLoggedIn: true,
        }));
        return { success: true };
      },

      login: (email, password) => {
        const { allUsers } = get();
        const user = allUsers.find(
          (u) => u.email.toLowerCase() === email.toLowerCase(),
        );
        if (!user)
          return { success: false, error: "No account found with this email." };
        if (user.passwordHash !== hashPassword(password)) {
          return { success: false, error: "Incorrect password." };
        }
        if (user.isDeactivated) {
          set((s) => ({
            allUsers: s.allUsers.map((u) =>
              u.id === user.id ? { ...u, isDeactivated: false } : u,
            ),
            currentUser: { ...user, isDeactivated: false },
            isLoggedIn: true,
          }));
          return { success: true };
        }
        set({ currentUser: user, isLoggedIn: true });
        return { success: true };
      },

      logout: () => {
        set({ currentUser: null, isLoggedIn: false });
        storageRemove("ride_result");
      },

      updateProfile: (updates) => {
        set((s) => {
          if (!s.currentUser) return s;
          const updated = { ...s.currentUser, ...updates };
          return {
            currentUser: updated,
            allUsers: s.allUsers.map((u) =>
              u.id === updated.id ? updated : u,
            ),
          };
        });
      },

      deleteAccount: (password) => {
        const { currentUser } = get();
        if (!currentUser) return { success: false, error: "Not logged in." };
        if (currentUser.passwordHash !== hashPassword(password)) {
          return { success: false, error: "Incorrect password." };
        }
        set((s) => ({
          allUsers: s.allUsers.filter((u) => u.id !== currentUser.id),
          currentUser: null,
          isLoggedIn: false,
        }));
        storageRemove("ride_result");
        return { success: true };
      },

      deactivateAccount: () => {
        set((s) => {
          if (!s.currentUser) return s;
          const updated = { ...s.currentUser, isDeactivated: true };
          return {
            allUsers: s.allUsers.map((u) =>
              u.id === updated.id ? updated : u,
            ),
            currentUser: null,
            isLoggedIn: false,
          };
        });
      },

      reactivateAccount: () => {
        const { currentUser } = get();
        if (!currentUser) return;
        const updated = { ...currentUser, isDeactivated: false };
        set((s) => ({
          currentUser: updated,
          allUsers: s.allUsers.map((u) => (u.id === updated.id ? updated : u)),
        }));
      },

      setCustomAvatar: (dataUrl) => {
        set((s) => {
          if (!s.currentUser) return s;
          const updated = {
            ...s.currentUser,
            customAvatar: dataUrl,
            avatarUrl: dataUrl,
          };
          return {
            currentUser: updated,
            allUsers: s.allUsers.map((u) =>
              u.id === updated.id ? updated : u,
            ),
          };
        });
      },
    }),
    {
      name: "sathi_auth",
    },
  ),
);
