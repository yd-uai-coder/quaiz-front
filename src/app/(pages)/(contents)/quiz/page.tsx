import { Suspense } from "react";
import { serverFetch } from "@/lib/api/server-fetch";
import { QuizListPageContent } from "@/features/quiz/components/QuizListPageContent";
import type { QuizListItem, QuizListResponse } from "@/features/quiz/api/types";

// クイズ一覧: mine/favorite未指定のベース取得(上限100件)は認証不要の公開データのため
// ISR化する(1分ごとに再検証。絞り込み・並び替え・ページングは引き続き全てクライアント側)。
export const revalidate = 60;

export default async function QuizListPage() {
  const quizzesResponse = await serverFetch<QuizListResponse>("/api/v1/quizzes?limit=100", revalidate);
  const initialQuizzes: QuizListItem[] | null = quizzesResponse?.items ?? null;

  // useSearchParams()を使うコンポーネントはSuspense境界の中に置く必要がある
  // (src/app/(pages)/(auth)/login/page.tsxと同じパターン)。
  return (
    <Suspense fallback={null}>
      <QuizListPageContent initialQuizzes={initialQuizzes} />
    </Suspense>
  );
}
