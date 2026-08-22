"use client";

import { useEffect } from "react";
import { useQuizStore } from "@/lib/stores/quiz-store";

export function useMissedQuizzes(limit?: number) {
  const { missedQuizzes, missedQuizzesStatus, missedQuizzesError, fetchMissedQuizzes } = useQuizStore();

  useEffect(() => {
    fetchMissedQuizzes(limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return { quizzes: missedQuizzes, status: missedQuizzesStatus, error: missedQuizzesError };
}
