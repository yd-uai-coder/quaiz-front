"use client";

import { Card } from "tamagui";
import { StyledHeader } from "@/components/parts/styled/StyledHeader";
import { QuizCard } from "@/components/parts/quiz/QuizCard";

type Props = {
  params: Promise<{ id: string }>;
};

export default function QuizPage({ params }: Props) {
  const question ="問題文が入ります。サンプルテキスト。ここに問題文がはいります。問題文が入ります。問題文が入ります。サンプルテキスト。ここに問題文がはいります。問題文が入ります。問題文が入ります。サンプルテキスト。ここに問題文がはいります。問題文が入ります。問題文が入ります。サンプルテキスト。ここに問題文がはいります。問題文が入ります。問題文が入ります。サンプルテキスト。ここに問題文がはいります。問題文が入ります。問題文が入ります。サンプルテキスト。ここに問題文がはいります。問題文が入ります。"
  const options = [
    {
      option:"選択肢1の回答",
      is_correct:false
    },
    {
      option:"選択肢2の回答",
      is_correct:true
    },
    {
      option:"選択肢3の回答",
      is_correct:false
    },
    {
      option:"選択肢4の回答",
      is_correct:false
    }
  ]

  return (
    <Card
      padding="$6"
      gap="$6"
      backgroundColor="white">
      <StyledHeader label="クイズ" />
      <QuizCard
        question={question}
        options={options}
      />
    </Card>
  );
}