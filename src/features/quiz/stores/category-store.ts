import { create } from "zustand";
import { fetchCategories, fetchCategoryRanking } from "@/features/quiz/api/quizzes";
import type { AsyncStatus } from "@/lib/api/types";
import { isCacheFresh } from "@/lib/api/cache";
import type { CategoryRanking, CategoryRead } from "@/features/quiz/api/types";

type CategoryStore = {
  items: CategoryRead[];
  status: AsyncStatus;
  error: string | null;
  fetch: () => Promise<void>;

  ranking: CategoryRanking[];
  rankingStatus: AsyncStatus;
  rankingError: string | null;
  rankingFetchedAt: number | null;
  rankingLastKey: string | null;
  fetchRanking: (limit?: number, options?: { force?: boolean }) => Promise<void>;
};

export const useCategoryStore = create<CategoryStore>((set, get) => ({
  items: [],
  status: "idle",
  error: null,
  // カテゴリー一覧を取得する
  fetch: async () => {
    // 取得中なら重複実行しない
    if (get().status === "loading") return;
    set({ status: "loading", error: null });
    try {
      const items = await fetchCategories();
      set({ items, status: "success" });
    } catch (e) {
      set({ status: "error", error: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },

  ranking: [],
  rankingStatus: "idle",
  rankingError: null,
  rankingFetchedAt: null,
  rankingLastKey: null,
  // 人気カテゴリーランキングを取得する
  fetchRanking: async (limit, options) => {
    const key = String(limit ?? "");
    const state = get();
    // 取得中なら重複実行しない
    if (state.rankingStatus === "loading") return;
    if (!options?.force && state.rankingStatus === "success" && state.rankingLastKey === key && isCacheFresh(state.rankingFetchedAt)) return;
    set({ rankingStatus: "loading", rankingError: null });
    try {
      const ranking = await fetchCategoryRanking(limit);
      set({ ranking, rankingStatus: "success", rankingFetchedAt: Date.now(), rankingLastKey: key });
    } catch (e) {
      set({ rankingStatus: "error", rankingError: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },
}));
