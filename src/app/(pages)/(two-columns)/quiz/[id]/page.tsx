"use client";

import { useParams } from "next/navigation";
import { Text } from "tamagui";
import { StyledCard } from "@/components/ui/primitives/StyledCard";
import { StyledHeader } from "@/components/ui/primitives/StyledHeader";
import { QuizCard } from "@/features/quiz/components/QuizCard";
import { useQuiz } from "@/features/quiz/hooks/useQuiz";
import { useShuffle } from "@/hooks/useShuffle";

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const { quiz, status, error } = useQuiz(id);

  const options = quiz?.options ?? [];
  const { items: shuffledOptions } = useShuffle(options);

  return (
    <StyledCard
      padding="$2"
      $md={{padding:"$6"}}
      gap="$6">
      <StyledHeader label="クイズ" />
      {/* 読み込み中/エラー/クイズ本体を状態で切替 */}
      {status === "loading" || status === "idle" ? (
        <Text>読み込み中...</Text>
      ) : status === "error" ? (
        <Text color="$red9">{error}</Text>
      ) : quiz ? (
        <QuizCard quizId={quiz.id} question={quiz.question} commentary={quiz.commentary} options={shuffledOptions} />
      ) : null}
    </StyledCard>
  );
}
