"use client";

import { useAutoFetch } from "@/lib/hooks/useAutoFetch";
import { useDifficultyLevelStore } from "@/lib/stores/difficulty-level-store";

export function useDifficultyLevels() {
  const { items, status, error, fetch } = useDifficultyLevelStore();

  useAutoFetch(status, fetch);

  return { difficultyLevels: items, status, error };
}
