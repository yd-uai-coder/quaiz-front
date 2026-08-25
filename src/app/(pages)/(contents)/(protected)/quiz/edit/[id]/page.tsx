"use client";
// CSR判断: RequireAuth配下、PATCH /quizzes/{id}によるミューテーション(選択肢編集)が
// 主目的のためISR化の対象外。

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToastController } from "@tamagui/toast";
import { z } from "zod";
import { H2, YStack, XStack, Paragraph, RadioGroup, Text } from "tamagui";
import { StyledCard } from "@/components/ui/primitives/StyledCard";
import { StyledHeader } from "@/components/ui/primitives/StyledHeader";
import { StyledButton } from "@/components/ui/primitives/StyledButton";
import { StyledInput } from "@/components/ui/primitives/StyledInput";
import { RadioGroupItem } from "@/components/ui/primitives/RadioGroupItem";
import { applyRules, requiredText, requiredSelection } from "@/lib/schemas/validation-rules";
import { useQuiz } from "@/features/quiz/hooks/useQuiz";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";

const ANSWER_RADIO_COLUMN_WIDTH = 40;

const quizEditSchema = z.object({
  answer1: applyRules(z.string(), requiredText("選択肢1")),
  answer2: applyRules(z.string(), requiredText("選択肢2")),
  answer3: applyRules(z.string(), requiredText("選択肢3")),
  answer4: applyRules(z.string(), requiredText("選択肢4")),
  correctAnswer: applyRules(z.string(), requiredSelection("正解")),
});

type QuizEditFormValues = z.infer<typeof quizEditSchema>;

// バリデーションエラーメッセージを1行で表示する
function FieldError({ message }: { message?: string }) {
  // メッセージが無ければ何も表示しない
  if (!message) return null;
  return (
    <Text color="$red9" fontSize="$2">
      {message}
    </Text>
  );
}

export default function QuizEditPage() {
  const { id } = useParams<{ id: string }>();
  const { quiz, status, error } = useQuiz(id);
  const { updateStatus, updateError, updateQuiz } = useQuizStore();
  const { show: showToast } = useToastController();

  const { control, handleSubmit, reset } = useForm<QuizEditFormValues>({
    resolver: zodResolver(quizEditSchema),
    defaultValues: {
      answer1: "",
      answer2: "",
      answer3: "",
      answer4: "",
      correctAnswer: "",
    },
  });

  useEffect(() => {
    // クイズ未取得なら初期化しない
    if (!quiz) return;
    // 取得したクイズの内容でフォームを初期化
    reset({
      answer1: quiz.options[0]?.content ?? "",
      answer2: quiz.options[1]?.content ?? "",
      answer3: quiz.options[2]?.content ?? "",
      answer4: quiz.options[3]?.content ?? "",
      correctAnswer: String(quiz.options.findIndex((option) => option.is_correct) + 1),
    });
  }, [quiz, reset]);

  // フォーム入力内容でクイズの選択肢を更新保存する
  async function onSave(values: QuizEditFormValues) {
    // クイズ未取得なら保存しない
    if (!quiz) return;
    const success = await updateQuiz(id, {
      options: [
        { id: quiz.options[0]?.id, content: values.answer1, is_correct: values.correctAnswer === "1" },
        { id: quiz.options[1]?.id, content: values.answer2, is_correct: values.correctAnswer === "2" },
        { id: quiz.options[2]?.id, content: values.answer3, is_correct: values.correctAnswer === "3" },
        { id: quiz.options[3]?.id, content: values.answer4, is_correct: values.correctAnswer === "4" },
      ],
    });
    // 保存成功時のみ完了トーストを表示
    if (success) {
      showToast("更新が完了しました", { duration: 2000 });
    }
  }

  return (
    <StyledCard
      padding="$2"
      $md={{padding:"$6"}}
      gap="$6">
      <StyledHeader label="クイズ編集" />
      {/* 読み込み中/エラー/編集フォームを状態で切替 */}
      {status === "loading" || status === "idle" ? (
        <Text>読み込み中...</Text>
      ) : status === "error" ? (
        <Text color="$red9">{error}</Text>
      ) : quiz ? (
        <>
          <YStack gap="$2">
            <H2 color="$blue10" >【問題】</H2>
            <Paragraph color="$color11">{quiz.question}</Paragraph>
          </YStack>
          <YStack gap="$2">
            <H2 color="$neutral10" >【選択肢】</H2>
            <Controller
              name="correctAnswer"
              control={control}
              render={({ field: correctAnswerField, fieldState: correctAnswerFieldState }) => (
                <YStack gap="$2">
                  <RadioGroup value={correctAnswerField.value} onValueChange={correctAnswerField.onChange}>
                    <YStack gap="$2">
                      <XStack alignItems="center" gap="$3">
                        <Text width={ANSWER_RADIO_COLUMN_WIDTH} textAlign="center" fontWeight="700">
                          正解
                        </Text>
                        <Text flex={1} fontWeight="700">
                          回答
                        </Text>
                      </XStack>
                      <Controller
                        name="answer1"
                        control={control}
                        render={({ field, fieldState }) => (
                          <YStack gap="$1">
                            <XStack alignItems="center" gap="$3">
                              <XStack width={ANSWER_RADIO_COLUMN_WIDTH} justifyContent="center">
                                <RadioGroupItem value="1" id="quiz-answer-1" />
                              </XStack>
                              <StyledInput flex={1} value={field.value} onChangeText={field.onChange} />
                            </XStack>
                            <FieldError message={fieldState.error?.message} />
                          </YStack>
                        )}
                      />
                      <Controller
                        name="answer2"
                        control={control}
                        render={({ field, fieldState }) => (
                          <YStack gap="$1">
                            <XStack alignItems="center" gap="$3">
                              <XStack width={ANSWER_RADIO_COLUMN_WIDTH} justifyContent="center">
                                <RadioGroupItem value="2" id="quiz-answer-2" />
                              </XStack>
                              <StyledInput flex={1} value={field.value} onChangeText={field.onChange} />
                            </XStack>
                            <FieldError message={fieldState.error?.message} />
                          </YStack>
                        )}
                      />
                      <Controller
                        name="answer3"
                        control={control}
                        render={({ field, fieldState }) => (
                          <YStack gap="$1">
                            <XStack alignItems="center" gap="$3">
                              <XStack width={ANSWER_RADIO_COLUMN_WIDTH} justifyContent="center">
                                <RadioGroupItem value="3" id="quiz-answer-3" />
                              </XStack>
                              <StyledInput flex={1} value={field.value} onChangeText={field.onChange} />
                            </XStack>
                            <FieldError message={fieldState.error?.message} />
                          </YStack>
                        )}
                      />
                      <Controller
                        name="answer4"
                        control={control}
                        render={({ field, fieldState }) => (
                          <YStack gap="$1">
                            <XStack alignItems="center" gap="$3">
                              <XStack width={ANSWER_RADIO_COLUMN_WIDTH} justifyContent="center">
                                <RadioGroupItem value="4" id="quiz-answer-4" />
                              </XStack>
                              <StyledInput flex={1} value={field.value} onChangeText={field.onChange} />
                            </XStack>
                            <FieldError message={fieldState.error?.message} />
                          </YStack>
                        )}
                      />
                    </YStack>
                  </RadioGroup>
                  <FieldError message={correctAnswerFieldState.error?.message} />
                </YStack>
              )}
            />
          </YStack>
          {/* 更新エラー時のみメッセージ表示 */}
          {updateStatus === "error" ? <Text color="$red9">{updateError}</Text> : null}
          <StyledButton disabled={updateStatus === "loading"} onPress={handleSubmit(onSave)}>
            {updateStatus === "loading" ? "更新中..." : "保存する"}
          </StyledButton>
        </>
      ) : null}
    </StyledCard>
  );
}
