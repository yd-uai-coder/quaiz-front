"use client";

import { useEffect, useMemo } from "react";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";
import type { PieSlice } from "@/components/ui/charts/PieChart";

const ANSWERED_QUIZZES_LIMIT = 100;
// PieChartの凡例がカード枠をはみ出さないよう、件数上位のカテゴリのみ個別表示し
// 残りは「その他」にまとめる(PieChartのパレットも5色までしか無いため)。
const TOP_CATEGORY_COUNT = 3;
const OTHER_LABEL = "その他";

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
    // 件数降順に並び替え、上位のみ個別スライス・残りは「その他」に合算する
    const sorted = Array.from(counts, ([label, value]) => ({ label, value })).sort(
      (a, b) => b.value - a.value
    );
    const top = sorted.slice(0, TOP_CATEGORY_COUNT);
    const otherTotal = sorted.slice(TOP_CATEGORY_COUNT).reduce((sum, s) => sum + s.value, 0);
    return otherTotal > 0 ? [...top, { label: OTHER_LABEL, value: otherTotal }] : top;
  }, [answeredQuizzes]);

  return { slices, status: answeredQuizzesStatus, error: answeredQuizzesError };
}
