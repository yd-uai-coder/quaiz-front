"use client";

import Link from "next/link";
import { Dialog, Label, Text, XStack, YStack } from "tamagui";
import { StyledButton } from "@/components/parts/styled/StyledButton";

export type DialogContentAnswerProps = {
  is_correct: boolean;
  answer: string;
  commentary: string;
  difficultyLevelName?: string;
  onFavorite?: () => void;
};

export function DialogContentAnswer({
  is_correct,
  answer,
  commentary,
  difficultyLevelName,
  onFavorite,
}: DialogContentAnswerProps) {
  return (
    <Dialog.Content
      elevate
      key="content"
      transition={[
        'quick',
        {
          opacity: {
            overshootClamping: true,
          },
        },
      ]}
      enterStyle={{ x: 0, y: -20, opacity: 0, scale: 0.9 }}
      exitStyle={{ x: 0, y: 10, opacity: 0, scale: 0.95 }}
      x={0}
      scale={1}
      opacity={1}
      y={0}
      maxWidth={900}
      padding="$4"
      $md={{padding:"$10"}}
    >
      <YStack gap="$4">
        {is_correct ? (
          <Dialog.Title color="$red9">正解！！</Dialog.Title>
        ) : (
          <Dialog.Title color="$blue9">残念...</Dialog.Title>
        )}
        <Dialog.Description >
          <Label size="$6" lineHeight="$6" fontWeight="bold">
            【正解は】
          </Label>
          <Text display="block">
            {answer}
          </Text>
          <Label size="$6" lineHeight="$6"  marginTop="$6" fontWeight="bold">
            【解説】
          </Label>
          <Text display="block">
            {commentary}
          </Text>
          {difficultyLevelName ? (
            <Text display="block" marginTop="$6" color="$color11" fontSize="$5">
              この問題のレベル：{difficultyLevelName}
            </Text>
          ) : null}
        </Dialog.Description>
        <YStack marginTop="$4" gap="$4">
          <Text fontSize="$8" color="$orange10" textAlign="center">この問題は気に入りましたか？？</Text>
          <XStack gap="$10" justifyContent="center">
            <Dialog.Close asChild>
              <StyledButton fontSize="$6" theme="blue" onPress={onFavorite}>
                お気に入りにする
              </StyledButton>
            </Dialog.Close>
            <Link href="/my-page">
              <StyledButton fontSize="$6" theme="green">マイページへ</StyledButton>
            </Link>
          </XStack>
        </YStack>
      </YStack>
    </Dialog.Content>
  );
}
