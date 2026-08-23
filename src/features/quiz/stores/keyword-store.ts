import { create } from "zustand";
import { fetchKeywordRanking, fetchKeywords } from "@/features/quiz/api/quizzes";
import type { AsyncStatus } from "@/lib/api/types";
import type { KeywordRanking, KeywordRead } from "@/features/quiz/api/types";

type KeywordStore = {
  items: KeywordRead[];
  status: AsyncStatus;
  error: string | null;
  fetch: () => Promise<void>;

  ranking: KeywordRanking[];
  rankingStatus: AsyncStatus;
  rankingError: string | null;
  fetchRanking: (limit?: number) => Promise<void>;
};

export const useKeywordStore = create<KeywordStore>((set, get) => ({
  items: [],
  status: "idle",
  error: null,
  // キーワード一覧を取得する
  fetch: async () => {
    // 取得中なら重複実行しない
    if (get().status === "loading") return;
    set({ status: "loading", error: null });
    try {
      const items = await fetchKeywords();
      set({ items, status: "success" });
    } catch (e) {
      set({ status: "error", error: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },

  ranking: [],
  rankingStatus: "idle",
  rankingError: null,
  // 人気キーワードランキングを取得する
  fetchRanking: async (limit) => {
    // 取得中なら重複実行しない
    if (get().rankingStatus === "loading") return;
    set({ rankingStatus: "loading", rankingError: null });
    try {
      const ranking = await fetchKeywordRanking(limit);
      set({ ranking, rankingStatus: "success" });
    } catch (e) {
      set({ rankingStatus: "error", rankingError: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },
}));
