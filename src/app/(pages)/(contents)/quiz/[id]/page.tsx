import { serverFetch } from "@/lib/api/server-fetch";
import { QuizDetailPageContent } from "@/features/quiz/components/QuizDetailPageContent";
import type { QuizRead } from "@/features/quiz/api/types";

// クイズ詳細: GET /quizzes/{id}は未認証でも200を返す(OptionalCurrentUserDep)ため、
// 表示部分はISR化する(5分ごとに再検証。クイズ本文は編集がない限りほぼ不変)。
// 回答送信・お気に入りはQuizCard内のクライアント処理として残す。
//
// serverFetchは「存在しない(404)」と「一時的な取得失敗」を区別せずどちらもnullを返すため、
// ここでnotFound()には倒さない(バックエンド不調時に誤って404を出してしまうのを避けるため)。
// 実在しないidの場合の表示は、既存のクライアント側(useQuiz)のエラー表示に委ねる
// (今回のISR化以前と同じ挙動)。
export const revalidate = 300;

export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const initialQuiz = await serverFetch<QuizRead>(`/api/v1/quizzes/${id}`, revalidate);

  return <QuizDetailPageContent initialQuiz={initialQuiz} />;
}
