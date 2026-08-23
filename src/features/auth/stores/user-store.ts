import { create } from "zustand";
import { fetchUserProfile, fetchUserSummary } from "@/features/auth/api/auth";
import type { AsyncStatus } from "@/lib/api/types";
import type { UserRead, UserSummary } from "@/features/auth/api/types";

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
  // ユーザープロフィールを取得する
  fetchProfile: async () => {
    // 取得中なら重複実行しない
    if (get().profileStatus === "loading") return;
    set({ profileStatus: "loading", profileError: null });
    try {
      const profile = await fetchUserProfile();
      set({ profile, profileStatus: "success" });
    } catch (e) {
      set({ profileStatus: "error", profileError: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },
  // プロフィール状態を初期化する
  resetProfile: () => set({ profile: null, profileStatus: "idle", profileError: null }),

  summary: null,
  summaryStatus: "idle",
  summaryError: null,
  // 正解数/回答数の集計を取得する
  fetchSummary: async () => {
    // 取得中なら重複実行しない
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
