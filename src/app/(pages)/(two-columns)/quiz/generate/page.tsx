"use client";

import { XStack, YStack,Card } from "tamagui";
import { useState } from "react";
import SelectGroupWithLabel from "@/components/parts/form/SelectGroupWithLabel";
import { StyledHeader } from "@/components/parts/styled/StyledHeader";
import { QuizCard } from "@/components/parts/quiz/QuizCard";
import { QuizGenerateSuggest } from "@/components/parts/quiz/QuizGenerateSuggest";
import keywordsData from "@/data/keywords.json";

export default function QuizPage() {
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

const FRUIT_ITEMS = [
  { value: "apple", label: "りんご" },
  { value: "orange", label: "みかん" },
  { value: "grape", label: "ぶどう" },
  { value: "banana", label: "バナナ" }
]

const [category,setCategory] = useState("")
const [difficulty,setDifficulty] = useState("")

// src/db/db:export-jsonで生成した静的スナップショット(DB/Turso不要で動作する)。
const suggestions = keywordsData.map((row) => row.name);


  return (
    <Card
      padding="$6"
      gap="$6"
      backgroundColor="white">
      <StyledHeader label="クイズをつくる" />
      <YStack alignItems="flex-Start">
        <SelectGroupWithLabel
          items={FRUIT_ITEMS}
          label="カテゴリー"
          labelWidth={60}
          name="category"
          value={category}
          onValueChange={setCategory}
        />
        <SelectGroupWithLabel
          items={FRUIT_ITEMS}
          label="むずかしさ"
          labelWidth={60}
          name="difficulty"
          value={difficulty}
          onValueChange={setDifficulty}
        />
        <QuizGenerateSuggest suggestions={suggestions} />
      </YStack>
      {question && options.length > 0 && (
        <QuizCard
          question={question}
          options={options}
        />
      )}
    </Card>
  );
}