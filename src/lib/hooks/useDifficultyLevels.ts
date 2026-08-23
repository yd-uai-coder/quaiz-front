"use client";

import { useAutoFetch } from "@/lib/hooks/useAutoFetch";
import { useDifficultyLevelStore } from "@/lib/stores/difficulty-level-store";

// 難易度レベル一覧を取得する
export function useDifficultyLevels() {
  const { items, status, error, fetch } = useDifficultyLevelStore();

  useAutoFetch(status, fetch);

  return { difficultyLevels: items, status, error };
}
