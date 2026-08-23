"use client";

import { useEffect } from "react";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";

// 指定IDのクイズ詳細を取得する
export function useQuiz(id: string) {
  const { detailById, detailStatus, detailError, fetchDetail } = useQuizStore();
  const quiz = detailById[id];

  useEffect(() => {
    // idが無ければ取得しない
    if (!id) return;
    // 未取得の場合のみ取得する
    if (!quiz) fetchDetail(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return { quiz, status: detailStatus, error: detailError };
}
