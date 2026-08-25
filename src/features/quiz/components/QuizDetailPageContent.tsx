"use client";

import { useParams } from "next/navigation";
import { Text } from "tamagui";
import { StyledCard } from "@/components/ui/primitives/StyledCard";
import { StyledHeader } from "@/components/ui/primitives/StyledHeader";
import { QuizCard } from "@/features/quiz/components/QuizCard";
import { useQuiz } from "@/features/quiz/hooks/useQuiz";
import { useShuffle } from "@/hooks/useShuffle";
import type { QuizRead } from "@/features/quiz/api/types";

export type QuizDetailPageContentProps = {
  /** Server Componentが事前取得した初期データ(取得失敗時はnull)。 */
  initialQuiz: QuizRead | null;
};

export function QuizDetailPageContent({ initialQuiz }: QuizDetailPageContentProps) {
  const { id } = useParams<{ id: string }>();
  const { quiz, status, error } = useQuiz(id);
  // クライアント側fetchが完了するまではサーバーが事前取得した初期データを使う
  // (ログイン中ユーザーの回答状況my_attempt等は、クライアント側fetch完了後に反映される)。
  const displayedQuiz = quiz ?? initialQuiz ?? undefined;

  const options = displayedQuiz?.options ?? [];
  const { items: shuffledOptions } = useShuffle(options);

  return (
    <StyledCard padding="$2" $md={{ padding: "$6" }} gap="$6">
      <StyledHeader label="クイズ" />
      {/* 読み込み中/エラー/クイズ本体を状態で切替 */}
      {!displayedQuiz && (status === "loading" || status === "idle") ? (
        <Text>読み込み中...</Text>
      ) : status === "error" && !displayedQuiz ? (
        <Text color="$red9">{error}</Text>
      ) : displayedQuiz ? (
        <QuizCard
          quizId={displayedQuiz.id}
          question={displayedQuiz.question}
          commentary={displayedQuiz.commentary}
          options={shuffledOptions}
        />
      ) : null}
    </StyledCard>
  );
}
