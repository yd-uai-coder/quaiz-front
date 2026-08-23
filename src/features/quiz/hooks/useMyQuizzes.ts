"use client";

import { useEffect } from "react";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";

// 自分が作成したクイズ一覧を取得する
export function useMyQuizzes(limit?: number) {
  const { myQuizzes, myQuizzesStatus, myQuizzesError, fetchMyQuizzes } = useQuizStore();

  useEffect(() => {
    fetchMyQuizzes(limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return { quizzes: myQuizzes, status: myQuizzesStatus, error: myQuizzesError };
}
