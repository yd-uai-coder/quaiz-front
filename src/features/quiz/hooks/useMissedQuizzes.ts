"use client";

import { useEffect } from "react";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";

// 間違えたクイズ一覧を取得する
export function useMissedQuizzes(limit?: number) {
  const { missedQuizzes, missedQuizzesStatus, missedQuizzesError, fetchMissedQuizzes } = useQuizStore();

  useEffect(() => {
    fetchMissedQuizzes(limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return { quizzes: missedQuizzes, status: missedQuizzesStatus, error: missedQuizzesError };
}
