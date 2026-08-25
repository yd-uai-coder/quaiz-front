"use client";
// CSR判断: RequireAuth配下で、mine=true等の完全にパーソナライズされたユーザー固有データ
// (作成したクイズ・お気に入り・間違えた問題)のみを扱うため、ISR化の対象外。

import { useRouter } from "next/navigation";
import { H2, Text, YStack, XStack } from "tamagui";
import { StyledCard } from "@/components/ui/primitives/StyledCard";
import { QuizStatCard } from "@/features/quiz/components/QuizStatCard";
import { LayoutList } from "@/components/ui/layout-blocks/LayoutList";
import { Column } from "@/components/ui/primitives/Column";
import { QUIZ_LIST_ITEMS_CONFIG, type QuizRow } from "@/features/quiz/components/QuizListItemsConfig";
import { QuizRowMenu } from "@/features/quiz/components/QuizRowMenu";
import { useMyQuizzes } from "@/features/quiz/hooks/useMyQuizzes";
import { useFavoriteQuizzes } from "@/features/quiz/hooks/useFavoriteQuizzes";
import { useMissedQuizzes } from "@/features/quiz/hooks/useMissedQuizzes";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";

const SECTION_LIMIT = 5;

export default function MyPage() {
  const router = useRouter();
  const myQuizzes = useMyQuizzes(SECTION_LIMIT);
  const favoriteQuizzes = useFavoriteQuizzes(SECTION_LIMIT);
  const missedQuizzes = useMissedQuizzes(SECTION_LIMIT);
  const fetchMyQuizzes = useQuizStore((s) => s.fetchMyQuizzes);
  const fetchFavoriteQuizzes = useQuizStore((s) => s.fetchFavoriteQuizzes);
  const fetchMissedQuizzes = useQuizStore((s) => s.fetchMissedQuizzes);

  // クイズ詳細ページへ遷移する
  function goToQuiz(row: QuizRow) {
    router.push(`/quiz/${row.id}`);
  }

  return (
    <YStack gap="$8" >
      <QuizStatCard />
      <StyledCard>
        <H2 textAlign="center" color="$blue9">つくったクイズ</H2>
        {/* 読み込み中/エラー/一覧を状態で切替 */}
        {myQuizzes.status === "loading" || myQuizzes.status === "idle" ? (
          <Text>読み込み中...</Text>
        ) : myQuizzes.status === "error" ? (
          <Text color="$red9">{myQuizzes.error}</Text>
        ) : (
          <LayoutList
            maxWidth={900}
            data={myQuizzes.quizzes}
            itemConfig={QUIZ_LIST_ITEMS_CONFIG}
            getRowKey={(row) => row.id}
            onItemClick={goToQuiz}
            rowMenu={(row) => (
              <QuizRowMenu row={row} onDeleted={() => fetchMyQuizzes(SECTION_LIMIT, { force: true })} />
            )}
          />
        )}
      </StyledCard>
      <XStack flexDirection="column" $md={{ flexDirection: "row" }} gap="$4">
        <Column flexGrow={1}>
          <StyledCard>
          <H2 textAlign="center" color="$green9">最近のお気に入り</H2>
          {/* 読み込み中/エラー/一覧を状態で切替 */}
          {favoriteQuizzes.status === "loading" || favoriteQuizzes.status === "idle" ? (
            <Text>読み込み中...</Text>
          ) : favoriteQuizzes.status === "error" ? (
            <Text color="$red9">{favoriteQuizzes.error}</Text>
          ) : (
            <LayoutList
              maxWidth={900}
              data={favoriteQuizzes.quizzes}
              itemConfig={QUIZ_LIST_ITEMS_CONFIG}
              getRowKey={(row) => row.id}
              onItemClick={goToQuiz}
              rowMenu={(row) => (
                <QuizRowMenu row={row} onDeleted={() => fetchFavoriteQuizzes(SECTION_LIMIT, { force: true })} />
              )}
            />
          )}
        </StyledCard>
        </Column>
        <Column flexGrow={1}>
          <StyledCard>
            <H2 textAlign="center" color="orange">間違えた問題</H2>
            {/* 読み込み中/エラー/一覧を状態で切替 */}
            {missedQuizzes.status === "loading" || missedQuizzes.status === "idle" ? (
              <Text>読み込み中...</Text>
            ) : missedQuizzes.status === "error" ? (
              <Text color="$red9">{missedQuizzes.error}</Text>
            ) : (
              <LayoutList
                maxWidth={900}
                data={missedQuizzes.quizzes}
                itemConfig={QUIZ_LIST_ITEMS_CONFIG}
                getRowKey={(row) => row.id}
                onItemClick={goToQuiz}
                rowMenu={(row) => (
                  <QuizRowMenu row={row} onDeleted={() => fetchMissedQuizzes(SECTION_LIMIT, { force: true })} />
                )}
              />
            )}
          </StyledCard>
        </Column>
      </XStack>
    </YStack>
  );
}
