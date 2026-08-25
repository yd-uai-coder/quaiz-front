import { create } from "zustand";
import { fetchUserProfile, fetchUserSummary } from "@/features/auth/api/auth";
import type { AsyncStatus } from "@/lib/api/types";
import { isCacheFresh } from "@/lib/api/cache";
import type { UserRead, UserSummary } from "@/features/auth/api/types";

type FetchOptions = { force?: boolean };

type UserStore = {
  profile: UserRead | null;
  profileStatus: AsyncStatus;
  profileError: string | null;
  fetchProfile: () => Promise<void>;
  resetProfile: () => void;

  summary: UserSummary | null;
  summaryStatus: AsyncStatus;
  summaryError: string | null;
  summaryFetchedAt: number | null;
  fetchSummary: (options?: FetchOptions) => Promise<void>;
  invalidateSummary: () => void;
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
  summaryFetchedAt: null,
  // 正解数/回答数の集計を取得する
  fetchSummary: async (options) => {
    const state = get();
    // 取得中なら重複実行しない
    if (state.summaryStatus === "loading") return;
    // 既に取得済みでキャッシュが新鮮なら再取得しない(回答後はinvalidateSummary()で無効化される)
    if (!options?.force && state.summaryStatus === "success" && isCacheFresh(state.summaryFetchedAt)) return;
    set({ summaryStatus: "loading", summaryError: null });
    try {
      const summary = await fetchUserSummary();
      set({ summary, summaryStatus: "success", summaryFetchedAt: Date.now() });
    } catch (e) {
      set({ summaryStatus: "error", summaryError: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },
  // 回答送信などの後、次回fetchSummaryで必ず再取得させる
  invalidateSummary: () => set({ summaryFetchedAt: null }),
}));
