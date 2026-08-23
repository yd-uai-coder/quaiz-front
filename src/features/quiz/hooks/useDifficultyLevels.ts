"use client";

import { useAutoFetch } from "@/hooks/useAutoFetch";
import { useDifficultyLevelStore } from "@/features/quiz/stores/difficulty-level-store";

// 難易度レベル一覧を取得する
export function useDifficultyLevels() {
  const { items, status, error, fetch } = useDifficultyLevelStore();

  useAutoFetch(status, fetch);

  return { difficultyLevels: items, status, error };
}
