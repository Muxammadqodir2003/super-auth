import { IUser } from "@/types";
import { create } from "zustand";

interface UseUserStore {
  user: IUser | null;
  setUser: (user: IUser) => void;
}

export const useUser = create<UseUserStore>()((set) => ({
  user: null,
  setUser: (user: IUser) => set({ user }),
}));
