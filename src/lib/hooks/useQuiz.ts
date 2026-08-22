"use client";

import { useEffect } from "react";
import { useQuizStore } from "@/lib/stores/quiz-store";

export function useQuiz(id: string) {
  const { detailById, detailStatus, detailError, fetchDetail } = useQuizStore();
  const quiz = detailById[id];

  useEffect(() => {
    if (!id) return;
    if (!quiz) fetchDetail(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return { quiz, status: detailStatus, error: detailError };
}
