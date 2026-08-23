"use client";

import { useEffect, useMemo } from "react";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";
import type { PieSlice } from "@/components/ui/charts/PieChart";

const ANSWERED_QUIZZES_LIMIT = 100;

// 回答済みクイズをカテゴリ別に集計しPieChart用データを返す
export function useAnsweredQuizzesByCategory() {
  const { answeredQuizzes, answeredQuizzesStatus, answeredQuizzesError, fetchAnsweredQuizzes } = useQuizStore();

  useEffect(() => {
    fetchAnsweredQuizzes(ANSWERED_QUIZZES_LIMIT);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const slices: PieSlice[] = useMemo(() => {
    const counts = new Map<string, number>();
    // カテゴリ名ごとに件数を積算する
    for (const quiz of answeredQuizzes) {
      counts.set(quiz.category.name, (counts.get(quiz.category.name) ?? 0) + 1);
    }
    return Array.from(counts, ([label, value]) => ({ label, value }));
  }, [answeredQuizzes]);

  return { slices, status: answeredQuizzesStatus, error: answeredQuizzesError };
}
