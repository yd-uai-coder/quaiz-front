"use client";

import { useRouter } from "next/navigation";
import { H3, Text, YStack, Group, Separator } from "tamagui";
import { StyledButton } from "@/components/parts/styled/StyledButton";
import { GuardedLink } from "@/components/parts/auth/GuardedLink";
import { LayoutList } from "@/components/layout/list/LayoutList";
import { QUIZ_LIST_ITEMS_CONFIG } from "@/components/parts/quiz/QuizListItemsConfig";
import { ListCard } from "@/components/parts/card/ListCard";
import { useCategoryRanking } from "@/lib/hooks/useCategoryRanking";
import { useKeywordRanking } from "@/lib/hooks/useKeywordRanking";
import { useLatestQuizzes } from "@/lib/hooks/useLatestQuizzes";

const RANKING_LIMIT = 4;
const LATEST_QUIZZES_LIMIT = 3;

// (two-columns)配下の全ページで共通表示される固定サイドバー。
export function Sidebar() {
  const router = useRouter();
  const { categoryRanking, status: categoryRankingStatus, error: categoryRankingError } =
    useCategoryRanking(RANKING_LIMIT);
  const { keywordRanking, status: keywordRankingStatus, error: keywordRankingError } =
    useKeywordRanking(RANKING_LIMIT);
  const { quizzes: latestQuizzes, status: latestQuizzesStatus, error: latestQuizzesError } =
    useLatestQuizzes(LATEST_QUIZZES_LIMIT);

  return (
    <YStack
      gap="$6"
      backgroundColor="white"
      borderWidth={1}
      borderColor="$gray5"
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
            >
            クイズをつくる
          </StyledButton>
        </GuardedLink>
      </Group>
      <Group>
        <H3 textAlign="center" color="$accent9">新着クイズ</H3>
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
      {categoryRankingStatus === "error" ? (
        <Text color="$red9">{categoryRankingError}</Text>
      ) : (
        <ListCard
          title="人気のカテゴリー"
          titleColor="$green9"
          borderColor="white"
          list={categoryRanking.map((c) => ({ label: c.name, href: `/quiz?category=${c.id}` }))}
          columns={{ base: 2, md: 2 }}
        />
      )}
      <Separator
        borderColor="$gray8"
        borderWidth={1}
        />
      {keywordRankingStatus === "error" ? (
        <Text color="$red9">{keywordRankingError}</Text>
      ) : (
        <ListCard
          title="人気のキーワード"
          titleColor="$blue9"
          borderColor="white"
          list={keywordRanking.map((k) => ({ label: k.keyword, href: `/quiz?keyword=${encodeURIComponent(k.keyword)}` }))}
          columns={{ base: 2, md: 2 }}
        />
      )}
    </YStack>
  );
}
