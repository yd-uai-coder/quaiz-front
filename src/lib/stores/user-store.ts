import { create } from "zustand";
import { fetchUserProfile, fetchUserSummary } from "@/lib/api/endpoints";
import type { AsyncStatus, UserRead, UserSummary } from "@/lib/api/types";

type UserStore = {
  profile: UserRead | null;
  profileStatus: AsyncStatus;
  profileError: string | null;
  fetchProfile: () => Promise<void>;
  resetProfile: () => void;

  summary: UserSummary | null;
  summaryStatus: AsyncStatus;
  summaryError: string | null;
  fetchSummary: () => Promise<void>;
};

export const useUserStore = create<UserStore>((set, get) => ({
  profile: null,
  profileStatus: "idle",
  profileError: null,
  fetchProfile: async () => {
    if (get().profileStatus === "loading") return;
    set({ profileStatus: "loading", profileError: null });
    try {
      const profile = await fetchUserProfile();
      set({ profile, profileStatus: "success" });
    } catch (e) {
      set({ profileStatus: "error", profileError: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },
  resetProfile: () => set({ profile: null, profileStatus: "idle", profileError: null }),

  summary: null,
  summaryStatus: "idle",
  summaryError: null,
  fetchSummary: async () => {
    if (get().summaryStatus === "loading") return;
    set({ summaryStatus: "loading", summaryError: null });
    try {
      const summary = await fetchUserSummary();
      set({ summary, summaryStatus: "success" });
    } catch (e) {
      set({ summaryStatus: "error", summaryError: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },
}));
