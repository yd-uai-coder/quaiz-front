"use client";

import { useEffect } from "react";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";
import type { QuizListParams } from "@/features/quiz/api/quizzes";

// 条件付きでクイズ一覧を取得する
export function useQuizzes(params?: QuizListParams) {
  const { list, listTotal, listPage, listLimit, listStatus, listError, fetchList } = useQuizStore();

  // paramsはオブジェクトのため参照比較だと呼び出し側の再レンダリングごとに毎回発火してしまう。
  // 値そのもので比較したいのでJSON化してdepsに使う。
  useEffect(() => {
    fetchList(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(params ?? {})]);

  return {
    quizzes: list,
    total: listTotal,
    page: listPage,
    limit: listLimit,
    status: listStatus,
    error: listError,
  };
}
