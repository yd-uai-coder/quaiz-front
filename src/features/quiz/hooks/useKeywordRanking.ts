"use client";

import { useEffect } from "react";
import { useKeywordStore } from "@/features/quiz/stores/keyword-store";

// 人気キーワードランキングを取得する
export function useKeywordRanking(limit?: number) {
  const { ranking, rankingStatus, rankingError, fetchRanking } = useKeywordStore();

  useEffect(() => {
    fetchRanking(limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return { keywordRanking: ranking, status: rankingStatus, error: rankingError };
}
