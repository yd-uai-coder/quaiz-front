"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, Text, YStack } from "tamagui";
import SelectGroupWithLabel from "@/components/parts/form/SelectGroupWithLabel";
import { StyledHeader } from "@/components/parts/styled/StyledHeader";
import { StyledButton } from "@/components/parts/styled/StyledButton";
import { QuizCard } from "@/components/parts/quiz/QuizCard";
import { QuizGenerateSuggest } from "@/components/parts/quiz/QuizGenerateSuggest";
import { useCategories } from "@/lib/hooks/useCategories";
import { useDifficultyLevels } from "@/lib/hooks/useDifficultyLevels";
import { useKeywords } from "@/lib/hooks/useKeywords";
import { useShuffle } from "@/lib/hooks/useShuffle";
import { useQuizStore } from "@/lib/stores/quiz-store";
import { applyRules, maxSelected, requiredSelection } from "@/lib/schemas/validation-rules";

const generateSchema = z.object({
  categoryId: applyRules(z.string(), requiredSelection("カテゴリー")),
  // むずかしさは未選択(プレースホルダー「指定なし」のまま)でも送信できるためバリデーション無し。
  difficultyLevelId: z.string(),
  keywords: applyRules(z.array(z.string()), maxSelected("キーワード", 3)),
});

type GenerateFormValues = z.infer<typeof generateSchema>;

export default function QuizGeneratePage() {
  const { categories } = useCategories();
  const { difficultyLevels } = useDifficultyLevels();
  const { keywords } = useKeywords();
  const { generated, generateStatus, generateError, generateQuiz } = useQuizStore();
  const { items: shuffledOptions } = useShuffle(generated?.options ?? []);

  const { control, handleSubmit } = useForm<GenerateFormValues>({
    resolver: zodResolver(generateSchema),
    defaultValues: { categoryId: "", difficultyLevelId: "", keywords: [] },
  });

  async function onGenerate(values: GenerateFormValues) {
    await generateQuiz({
      category_id: values.categoryId,
      difficulty_level_id: values.difficultyLevelId || null,
      keywords: values.keywords,
    });
  }

  return (
    <Card
      padding="$2"
      $md={{padding:"$6"}}
      gap="$6"
      backgroundColor="white">
      <StyledHeader label="クイズをつくる" />
      <YStack alignItems="flex-start" gap="$4">
        <Controller
          name="categoryId"
          control={control}
          render={({ field, fieldState }) => (
            <SelectGroupWithLabel
              items={categories.map((c) => ({ value: c.id, label: c.name }))}
              label="カテゴリー"
              labelWidth={60}
              placeholder="カテゴリー（必須）"
              value={field.value}
              onValueChange={field.onChange}
              errorMessage={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="difficultyLevelId"
          control={control}
          render={({ field }) => (
            <SelectGroupWithLabel
              items={difficultyLevels.map((d) => ({ value: d.id, label: d.name }))}
              label="むずかしさ"
              labelWidth={60}
              placeholder="指定なし"
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <Controller
          name="keywords"
          control={control}
          render={({ field }) => (
            <QuizGenerateSuggest
              suggestions={keywords.map((k) => k.keyword)}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </YStack>
      {generateStatus === "error" ? <Text color="$red9">{generateError}</Text> : null}
      <StyledButton disabled={generateStatus === "loading"} onPress={handleSubmit(onGenerate)}>
        {generateStatus === "loading" ? "生成中..." : "クイズを生成する"}
      </StyledButton>
      {generateStatus === "success" && generated && (
        <QuizCard
          quizId={generated.id}
          question={generated.question}
          commentary={generated.commentary}
          options={shuffledOptions}
          difficultyLevelName={generated.difficulty_level.name}
        />
      )}
    </Card>
  );
}
