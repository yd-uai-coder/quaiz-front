"use client";
// CSR判断: RequireAuth配下、POST /quizzes/generateへのフォーム送信が主目的のため
// ISR化の対象外(カテゴリ/難易度/キーワードの選択肢自体は公開データだが、ページ全体としては
// 要ログイン・ミューテーション中心のためクライアント側取得のままとする)。

import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Text, YStack } from "tamagui";
import SelectGroupWithLabel from "@/components/ui/form/SelectGroupWithLabel";
import { StyledCard } from "@/components/ui/primitives/StyledCard";
import { StyledHeader } from "@/components/ui/primitives/StyledHeader";
import { StyledButton } from "@/components/ui/primitives/StyledButton";
import { QuizCard } from "@/features/quiz/components/QuizCard";
import { QuizGenerateSuggest } from "@/features/quiz/components/QuizGenerateSuggest";
import { useCategories } from "@/features/quiz/hooks/useCategories";
import { useDifficultyLevels } from "@/features/quiz/hooks/useDifficultyLevels";
import { useKeywords } from "@/features/quiz/hooks/useKeywords";
import { useShuffle } from "@/hooks/useShuffle";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";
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
  const { generated, generateStatus, generateError, generateQuiz, resetGenerate } = useQuizStore();
  const { items: shuffledOptions } = useShuffle(generated?.options ?? []);
  // 1度生成に成功したら、このページ滞在中(=再マウントされるまで)はボタンを非活性のままにする。
  // generateStatusは失敗時"error"→再試行可能に戻るが、こちらは成功後ずっとtrueのまま。
  const [hasGenerated, setHasGenerated] = useState(false);

  // ストア(useQuizStore)はページを離れても破棄されないモジュール単位のシングルトンのため、
  // このページを離れる際にgenerated/generateStatusをリセットしておく。こうしないと、次に
  // このページを再訪した瞬間に前回生成したクイズがそのまま表示されてしまう
  // (マウント時にリセットすると一瞬前回データが見えてから消えるチラつきが出るため、
  // アンマウント時=離脱時にリセットする)。
  useEffect(() => {
    return () => resetGenerate();
  }, [resetGenerate]);

  const { control, handleSubmit } = useForm<GenerateFormValues>({
    resolver: zodResolver(generateSchema),
    defaultValues: { categoryId: "", difficultyLevelId: "", keywords: [] },
  });

  // 選択したカテゴリー等でクイズを生成する
  async function onGenerate(values: GenerateFormValues) {
    const ok = await generateQuiz({
      category_id: values.categoryId,
      difficulty_level_id: values.difficultyLevelId || null,
      keywords: values.keywords,
    });
    if (ok) setHasGenerated(true);
  }

  return (
    <StyledCard
      padding="$2"
      $md={{padding:"$6"}}
      gap="$6">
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
      {/* 生成エラー時のみメッセージ表示 */}
      {generateStatus === "error" ? <Text color="$red9">{generateError}</Text> : null}
      <StyledButton
        disabled={generateStatus === "loading" || hasGenerated}
        disabledStyle={{ backgroundColor: "$gray8", opacity: 0.6 }}
        onPress={handleSubmit(onGenerate)}
      >
        {generateStatus === "loading" ? "生成中..." : "クイズを生成する"}
      </StyledButton>
      {/* 生成済みなら再生成できない旨を案内(別のクイズを作るにはページ遷移が必要) */}
      {hasGenerated ? (
        <Text color="$color10" fontSize="$3">
          このページでは1度だけ生成できます。別のクイズを作るにはページを離れて開き直してください。
        </Text>
      ) : null}
      {/* 生成成功時のみ結果カードを表示 */}
      {generateStatus === "success" && generated && (
        <QuizCard
          quizId={generated.id}
          question={generated.question}
          commentary={generated.commentary}
          options={shuffledOptions}
          difficultyLevelName={generated.difficulty_level.name}
        />
      )}
    </StyledCard>
  );
}
