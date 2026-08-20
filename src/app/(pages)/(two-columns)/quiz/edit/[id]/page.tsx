"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { H2, YStack, XStack, Card, TextArea, Input, RadioGroup, Text } from "tamagui";
import { StyledHeader } from "@/components/parts/styled/StyledHeader";
import { StyledButton } from "@/components/parts/styled/StyledButton";
import { RadioGroupItem } from "@/components/parts/form/radio/RadioGroupItem";
import { applyRules, requiredText, requiredSelection } from "@/lib/schemas/validation-rules";

type Props = {
  params: Promise<{ id: string }>;
};

const ANSWER_RADIO_COLUMN_WIDTH = 40;

const quizEditSchema = z.object({
  question: applyRules(z.string(), requiredText("問題文")),
  answer1: applyRules(z.string(), requiredText("選択肢1")),
  answer2: applyRules(z.string(), requiredText("選択肢2")),
  answer3: applyRules(z.string(), requiredText("選択肢3")),
  answer4: applyRules(z.string(), requiredText("選択肢4")),
  correctAnswer: applyRules(z.string(), requiredSelection("正解")),
});

type QuizEditFormValues = z.infer<typeof quizEditSchema>;

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <Text color="$red9" fontSize="$2">
      {message}
    </Text>
  );
}

export default function QuizPage({ params }: Props) {
  const { control, handleSubmit } = useForm<QuizEditFormValues>({
    resolver: zodResolver(quizEditSchema),
    defaultValues: {
      question:
        "問題文が入ります。サンプルテキスト。ここに問題文がはいります。問題文が入ります。問題文が入ります。サンプルテキスト。ここに問題文がはいります。問題文が入ります。問題文が入ります。サンプルテキスト。ここに問題文がはいります。問題文が入ります。問題文が入ります。サンプルテキスト。ここに問題文がはいります。問題文が入ります。問題文が入ります。サンプルテキスト。ここに問題文がはいります。問題文が入ります。問題文が入ります。サンプルテキスト。ここに問題文がはいります。問題文が入ります。",
      answer1: "1：選択肢1の回答",
      answer2: "2：選択肢2の回答",
      answer3: "3：選択肢3の回答",
      answer4: "4：選択肢4の回答",
      correctAnswer: "1",
    },
  });

  function onSave(values: QuizEditFormValues) {
    console.log("save", values);
  }

  return (
    <Card
      padding="$6"
      gap="$6"
      backgroundColor="white">
      <StyledHeader label="クイズ編集" />
      <YStack gap="$2">
        <H2 color="$blue10" >【問題】</H2>
        <Controller
          name="question"
          control={control}
          render={({ field, fieldState }) => (
            <YStack gap="$1">
              <TextArea value={field.value} onChangeText={field.onChange} />
              <FieldError message={fieldState.error?.message} />
            </YStack>
          )}
        />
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
                          <Input flex={1} value={field.value} onChangeText={field.onChange} />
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
                          <Input flex={1} value={field.value} onChangeText={field.onChange} />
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
                          <Input flex={1} value={field.value} onChangeText={field.onChange} />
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
                          <Input flex={1} value={field.value} onChangeText={field.onChange} />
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
      <StyledButton onPress={handleSubmit(onSave)}>
        保存する
      </StyledButton>

    </Card>
  );
}
