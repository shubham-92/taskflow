import { create } from "zustand";

import { api } from "@/lib/api-client";
import type { User } from "@/types/auth";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

type AuthState = {
  user: User | null;
  accessToken: string | null;
  status: AuthStatus;
  setSession: (user: User, accessToken: string) => void;
  clearSession: () => void;
  bootstrap: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: null,
  status: "loading",
  setSession: (user, accessToken) => {
    set({
      user,
      accessToken,
      status: "authenticated",
    });
  },
  clearSession: () => {
    set({
      user: null,
      accessToken: null,
      status: "unauthenticated",
    });
  },
  bootstrap: async () => {
    if (get().status === "authenticated") {
      return;
    }

    try {
      const response = await api.post("/auth/refresh");
      set({
        user: response.data.data.user,
        accessToken: response.data.data.accessToken,
        status: "authenticated",
      });
    } catch {
      set({
        user: null,
        accessToken: null,
        status: "unauthenticated",
      });
    }
  },
}));

