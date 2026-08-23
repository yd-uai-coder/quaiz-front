"use client";

import { useEffect } from "react";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";

// 新着クイズ一覧を取得する
export function useLatestQuizzes(limit?: number) {
  const { latestQuizzes, latestQuizzesStatus, latestQuizzesError, fetchLatestQuizzes } = useQuizStore();

  useEffect(() => {
    fetchLatestQuizzes(limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return { quizzes: latestQuizzes, status: latestQuizzesStatus, error: latestQuizzesError };
}
