import { create } from "zustand";

interface UseAuthStore {
  authState: "login" | "register" | "verify" | "forgot-password";
  setAuthState: (
    state: "login" | "register" | "verify" | "forgot-password",
  ) => void;
}

export const useAuthState = create<UseAuthStore>((set) => ({
  authState: "verify",
  setAuthState: (authState) => set({ authState }),
}));
