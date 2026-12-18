import { create } from "zustand";

interface UseEmailStore {
  email: string | null;
  setEmail: (email: string | null) => void;
}

export const useEmailStore = create<UseEmailStore>((set) => ({
  email: null,
  setEmail: (email) => set({ email }),
}));
