"use client";

import { useEffect } from "react";
import { useKeywordStore } from "@/lib/stores/keyword-store";

export function useKeywordRanking(limit?: number) {
  const { ranking, rankingStatus, rankingError, fetchRanking } = useKeywordStore();

  useEffect(() => {
    fetchRanking(limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return { keywordRanking: ranking, status: rankingStatus, error: rankingError };
}
