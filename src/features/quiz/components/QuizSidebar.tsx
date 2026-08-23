"use client";

import { useRouter } from "next/navigation";
import { H3, Text, Group, Separator } from "tamagui";
import { StyledButton } from "@/components/ui/primitives/StyledButton";
import { GuardedLink } from "@/features/auth/components/GuardedLink";
import { LayoutList } from "@/components/ui/layout-blocks/LayoutList";
import { QUIZ_LIST_ITEMS_CONFIG } from "@/features/quiz/components/QuizListItemsConfig";
import { ListCard } from "@/components/ui/data/ListCard";
import { useCategoryRanking } from "@/features/quiz/hooks/useCategoryRanking";
import { useKeywordRanking } from "@/features/quiz/hooks/useKeywordRanking";
import { useLatestQuizzes } from "@/features/quiz/hooks/useLatestQuizzes";
import { StyledCard } from "@/components/ui/primitives/StyledCard";

const RANKING_LIMIT = 4;
const LATEST_QUIZZES_LIMIT = 3;

// クイズ作成導線・新着クイズ・人気ランキングを表示する固定サイドバー
export function QuizSidebar() {
  const router = useRouter();
  const { categoryRanking, status: categoryRankingStatus, error: categoryRankingError } =
    useCategoryRanking(RANKING_LIMIT);
  const { keywordRanking, status: keywordRankingStatus, error: keywordRankingError } =
    useKeywordRanking(RANKING_LIMIT);
  const { quizzes: latestQuizzes, status: latestQuizzesStatus, error: latestQuizzesError } =
    useLatestQuizzes(LATEST_QUIZZES_LIMIT);

  return (
    <StyledCard
      gap="$6"
      borderRadius="$5"
      paddingVertical="$4"
      minWidth={350}
      paddingHorizontal="$2"

      $md={{ paddingHorizontal: "$4" }}
      >
      <Group alignItems="center">
        <GuardedLink href="/quiz/generate">
          <StyledButton
            marginTop="$4"
            maxWidth={320}
            theme="red"
            size="$7"
            fontSize="$7"

            >
            クイズをつくる
          </StyledButton>
        </GuardedLink>
      </Group>
      <Group>
        <H3 textAlign="center" color="orange" marginBottom="$4">新着クイズ</H3>
        {/* 読み込み中/エラー/一覧を状態で切替 */}
        {latestQuizzesStatus === "loading" || latestQuizzesStatus === "idle" ? (
          <Text>読み込み中...</Text>
        ) : latestQuizzesStatus === "error" ? (
          <Text color="$red9">{latestQuizzesError}</Text>
        ) : (
          <LayoutList
            data={latestQuizzes}
            itemConfig={QUIZ_LIST_ITEMS_CONFIG}
            getRowKey={(row) => row.id}
            onItemClick={(row) => router.push(`/quiz/${row.id}`)}
          />
        )}
      </Group>
      <Separator
        borderColor="$gray5"
        borderWidth={1}
        />
      {/* エラー時のみメッセージ、それ以外は一覧を表示 */}
      {categoryRankingStatus === "error" ? (
        <Text color="$red9">{categoryRankingError}</Text>
      ) : (
        <ListCard
          title="人気のカテゴリー"
          titleColor="$green8"
          list={categoryRanking.map((c) => ({ label: c.name, href: `/quiz?category=${c.id}` }))}
          columns={{ base: 2, md: 2 }}
        />
      )}
      <Separator
        borderColor="$gray5"
        borderWidth={1}
        />
      {/* エラー時のみメッセージ、それ以外は一覧を表示 */}
      {keywordRankingStatus === "error" ? (
        <Text color="$red9">{keywordRankingError}</Text>
      ) : (
        <ListCard
          title="人気のキーワード"
          titleColor="$blue8"
          list={keywordRanking.map((k) => ({ label: k.keyword, href: `/quiz?keyword=${encodeURIComponent(k.keyword)}` }))}
          columns={{ base: 2, md: 2 }}
        />
      )}
    </StyledCard>
  );
}
