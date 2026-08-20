"use client";

import { H2, Paragraph, YStack } from "tamagui";
import { ButtonWithDialog } from "@/components/parts/dialog/ButtonWithDialog";
import { DialogContentAnswer } from "@/components/parts/dialog/DialogContentAnswer";

export type OptionObj ={
  option:string;
  is_correct:boolean;
}

export type QuizCardProps={
  question:string;
  options:OptionObj[]
}

const OPTION_THEMES = ["blue", "green", "orange", "red"] as const;

export function QuizCard({ question, options }: QuizCardProps) {
  return(
    <>
      <YStack gap="$2">
        <H2 color="$blue10" >【問題】</H2>
        <Paragraph color="$color11">
          {question}
        </Paragraph>
      </YStack>
      <YStack gap="$2">
        <H2 color="$neutral10" >【選択肢】</H2>
        {options.map((option, index) => (
          <ButtonWithDialog
            key={index}
            buttonLabel={`${index + 1}：${option.option}`}
            justifyContent="flex-start"
            marginTop="$2"
            theme={OPTION_THEMES[index % OPTION_THEMES.length]}
            size="$6"
          >
            <DialogContentAnswer is_correct={option.is_correct} />
          </ButtonWithDialog>
        ))}
      </YStack>
    </>
  );
}
