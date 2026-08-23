"use client";

import { useEffect } from "react";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";

// お気に入り登録したクイズ一覧を取得する
export function useFavoriteQuizzes(limit?: number) {
  const { favoriteQuizzes, favoriteQuizzesStatus, favoriteQuizzesError, fetchFavoriteQuizzes } = useQuizStore();

  useEffect(() => {
    fetchFavoriteQuizzes(limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return { quizzes: favoriteQuizzes, status: favoriteQuizzesStatus, error: favoriteQuizzesError };
}
