import { serverFetch } from "@/lib/api/server-fetch";
import { HomePageContent } from "@/features/quiz/components/HomePageContent";
import type { CategoryRanking, KeywordRanking, QuizListItem, QuizListResponse } from "@/features/quiz/api/types";

// トップページ: 新着クイズ・カテゴリ/キーワードランキングは認証不要の公開データのみで
// 構成されるためISR化する(1分ごとに再検証。詳細はプランファイル参照)。
export const revalidate = 60;

const RANKING_LIMIT = 4;

export default async function Home() {
  const [quizzesResponse, categoryRanking, keywordRanking] = await Promise.all([
    serverFetch<QuizListResponse>("/api/v1/quizzes?limit=5", revalidate),
    serverFetch<CategoryRanking[]>(`/api/v1/categories/ranking?limit=${RANKING_LIMIT}`, revalidate),
    serverFetch<KeywordRanking[]>(`/api/v1/keywords/ranking?limit=${RANKING_LIMIT}`, revalidate),
  ]);
  const initialQuizzes: QuizListItem[] | null = quizzesResponse?.items ?? null;

  return (
    <HomePageContent
      initialQuizzes={initialQuizzes}
      initialCategoryRanking={categoryRanking}
      initialKeywordRanking={keywordRanking}
    />
  );
}
