import { create } from "zustand";
import { fetchDifficultyLevels } from "@/features/quiz/api/quizzes";
import type { AsyncStatus } from "@/lib/api/types";
import type { DifficultyLevelRead } from "@/features/quiz/api/types";

type DifficultyLevelStore = {
  items: DifficultyLevelRead[];
  status: AsyncStatus;
  error: string | null;
  fetch: () => Promise<void>;
};

export const useDifficultyLevelStore = create<DifficultyLevelStore>((set, get) => ({
  items: [],
  status: "idle",
  error: null,
  // 難易度レベル一覧を取得する
  fetch: async () => {
    // 取得中なら重複実行しない
    if (get().status === "loading") return;
    set({ status: "loading", error: null });
    try {
      const items = await fetchDifficultyLevels();
      set({ items, status: "success" });
    } catch (e) {
      set({ status: "error", error: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },
}));
