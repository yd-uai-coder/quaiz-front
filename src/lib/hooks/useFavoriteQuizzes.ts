"use client";

import { useEffect } from "react";
import { useQuizStore } from "@/lib/stores/quiz-store";

export function useFavoriteQuizzes(limit?: number) {
  const { favoriteQuizzes, favoriteQuizzesStatus, favoriteQuizzesError, fetchFavoriteQuizzes } = useQuizStore();

  useEffect(() => {
    fetchFavoriteQuizzes(limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return { quizzes: favoriteQuizzes, status: favoriteQuizzesStatus, error: favoriteQuizzesError };
}
