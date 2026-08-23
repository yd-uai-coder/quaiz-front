"use client";

import { H2,Text,YStack,XStack } from "tamagui";
import { StatCard } from "@/components/ui/data/StatCard";
import { StyledCard } from "@/components/ui/primitives/StyledCard";
import { PieChart } from "@/components/ui/charts/PieChart";
import { useUserSummary } from "@/features/auth/hooks/useUserSummary";
import { useAnsweredQuizzesByCategory } from "@/features/quiz/hooks/useAnsweredQuizzesByCategory";
import { Column } from "@/components/ui/primitives/Column";

// 正解数/回答数とカテゴリ分布を並べて表示する成績カード
export function QuizStatCard() {
  const { summary, status: summaryStatus, error: summaryError } = useUserSummary();
  const { slices, status: categoryStatus, error: categoryError } = useAnsweredQuizzesByCategory();

  return (
    <XStack flexDirection="column" $md={{ flexDirection: "row" }} gap="$4">
      <Column flexGrow={1}>
      <YStack gap="$2">
        <H2 color="$red11" padding="$2">成績</H2>
        {/* 読み込み中/エラー/成績を状態で切替 */}
        {summaryStatus === "loading" || summaryStatus === "idle" ? (
          <Text>読み込み中...</Text>
        ) : summaryStatus === "error" ? (
          <Text color="$red9">{summaryError}</Text>
        ) : summary ? (
          <StatCard
            label="正解数/回答数"
            value={`${summary.corrected_count} / ${summary.challenged_count}`}
            subtitle="全期間の合計"
          />
        ) : null}
      </YStack>
      </Column>
      <Column flexGrow={1}>
        <StyledCard $md={{ flex: 1 }}>
          <Text fontSize="$2" fontWeight="700" color="$color11" letterSpacing={1}>
            カテゴリ分布
          </Text>
          {/* 読み込み中/エラー/分布を状態で切替 */}
          {categoryStatus === "loading" || categoryStatus === "idle" ? (
            <Text>読み込み中...</Text>
          ) : categoryStatus === "error" ? (
            <Text color="$red9">{categoryError}</Text>
          ) : slices.length > 0 ? (
            <PieChart slices={slices} />
          ) : (
            <Text color="$color9">まだ回答した問題がありません</Text>
          )}
        </StyledCard>
      </Column>
    </XStack>
  );
}
