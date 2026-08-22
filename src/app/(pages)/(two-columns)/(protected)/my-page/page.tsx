"use client";

import { useRouter } from "next/navigation";
import { H2, Text, YStack, XStack, Card } from "tamagui";
import { LayoutList } from "@/components/layout/list/LayoutList";
import { Column } from "@/components/parts/column/Column";
import { QUIZ_LIST_ITEMS_CONFIG, type QuizRow } from "@/components/parts/quiz/QuizListItemsConfig";
import { QuizRowMenu } from "@/components/parts/quiz/QuizRowMenu";
import { useMyQuizzes } from "@/lib/hooks/useMyQuizzes";
import { useFavoriteQuizzes } from "@/lib/hooks/useFavoriteQuizzes";
import { useMissedQuizzes } from "@/lib/hooks/useMissedQuizzes";
import { useQuizStore } from "@/lib/stores/quiz-store";

const SECTION_LIMIT = 5;

export default function MyPage() {
  const router = useRouter();
  const myQuizzes = useMyQuizzes(SECTION_LIMIT);
  const favoriteQuizzes = useFavoriteQuizzes(SECTION_LIMIT);
  const missedQuizzes = useMissedQuizzes(SECTION_LIMIT);
  const fetchMyQuizzes = useQuizStore((s) => s.fetchMyQuizzes);
  const fetchFavoriteQuizzes = useQuizStore((s) => s.fetchFavoriteQuizzes);
  const fetchMissedQuizzes = useQuizStore((s) => s.fetchMissedQuizzes);

  function goToQuiz(row: QuizRow) {
    router.push(`/quiz/${row.id}`);
  }

  return (
    <YStack gap="$8" >
      <Card
        backgroundColor="white"
        padding="$4"
        gap="$4"
      >
        <H2 textAlign="center" color="$blue9">つくったクイズ</H2>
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
            rowMenu={(row) => <QuizRowMenu row={row} onDeleted={() => fetchMyQuizzes(SECTION_LIMIT)} />}
          />
        )}
      </Card>
      <XStack flexDirection="column" $md={{ flexDirection: "row" }} gap="$4">
        <Column flexGrow={1}>
          <Card
            backgroundColor="white"
            padding="$4"
            gap="$4"
          >
          <H2 textAlign="center" color="$green9">最近のお気に入り</H2>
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
                <QuizRowMenu row={row} onDeleted={() => fetchFavoriteQuizzes(SECTION_LIMIT)} />
              )}
            />
          )}
        </Card>
        </Column>
        <Column flexGrow={1}>
          <Card
            backgroundColor="white"
            padding="$4"
            gap="$4"
          >
            <H2 textAlign="center" color="$accent9">間違えた問題</H2>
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
                  <QuizRowMenu row={row} onDeleted={() => fetchMissedQuizzes(SECTION_LIMIT)} />
                )}
              />
            )}
          </Card>
        </Column>
      </XStack>
    </YStack>
  );
}
