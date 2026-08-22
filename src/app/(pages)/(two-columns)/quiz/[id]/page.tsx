"use client";

import { useParams } from "next/navigation";
import { Card, Text } from "tamagui";
import { StyledHeader } from "@/components/parts/styled/StyledHeader";
import { QuizCard } from "@/components/parts/quiz/QuizCard";
import { useQuiz } from "@/lib/hooks/useQuiz";
import { useShuffle } from "@/lib/hooks/useShuffle";

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const { quiz, status, error } = useQuiz(id);

  const options = quiz?.options ?? [];
  const { items: shuffledOptions } = useShuffle(options);

  return (
    <Card
      padding="$2"
      $md={{padding:"$6"}}
      gap="$6"
      backgroundColor="white">
      <StyledHeader label="クイズ" />
      {status === "loading" || status === "idle" ? (
        <Text>読み込み中...</Text>
      ) : status === "error" ? (
        <Text color="$red9">{error}</Text>
      ) : quiz ? (
        <QuizCard quizId={quiz.id} question={quiz.question} commentary={quiz.commentary} options={shuffledOptions} />
      ) : null}
    </Card>
  );
}
