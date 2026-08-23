"use client";

import { useEffect } from "react";
import { useCategoryStore } from "@/features/quiz/stores/category-store";

// 人気カテゴリーランキングを取得する
export function useCategoryRanking(limit?: number) {
  const { ranking, rankingStatus, rankingError, fetchRanking } = useCategoryStore();

  useEffect(() => {
    fetchRanking(limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return { categoryRanking: ranking, status: rankingStatus, error: rankingError };
}
