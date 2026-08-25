"use client";

import { useEffect } from "react";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";

// 新着クイズ一覧を取得する
export function useLatestQuizzes(limit?: number) {
  const { latestQuizzes, latestQuizzesStatus, latestQuizzesError, latestQuizzesFetchedAt, fetchLatestQuizzes } =
    useQuizStore();

  // サイドバーはページ遷移をまたいで常にマウントされたままのため、依存配列にlatestQuizzesFetchedAt
  // を加えることで、他所でのクイズ生成(generateQuiz()がlatestQuizzesFetchedAtをnullにする)による
  // キャッシュ無効化が起きた時だけ再発火して最新化する。秒数ベースのポーリングは行わない
  // (「新着クイズ」は常に最新である優先度が高くないため)。fetch成功直後にもfetchedAtの更新で
  // 再発火するが、fetchLatestQuizzes内部のisCacheFresh判定で即returnするため実通信は発生しない。
  useEffect(() => {
    fetchLatestQuizzes(limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit, latestQuizzesFetchedAt]);

  return { quizzes: latestQuizzes, status: latestQuizzesStatus, error: latestQuizzesError };
}
