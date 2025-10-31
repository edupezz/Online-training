import { LearnerUserServiceTypes } from "@models/services/LearnerUserService";
import create from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type LearnerStore = {
  user: LearnerUserServiceTypes.OutputUser | null;
  setUser: (user: LearnerUserServiceTypes.OutputUser) => void;
  clear: () => void;
  isAdmin: () => boolean;
};

export const useLearnerStore = create(
  subscribeWithSelector<LearnerStore>((set, get) => ({
    user: null,
    setUser: (user) => {
      set({ user });
    },
    isAdmin: () => {
      const user = get().user;
      if (!user) return false;
      return user.roles.some((role) => role.name === "admin");
    },

    clear: () => {
      set({ user: null }, true);
    },
  }))
);
