"use client";

import { AlertDialog, Label, Text, XStack, YStack } from "tamagui";
import { StyledButton } from "@/components/parts/styled/StyledButton";

export type DialogContentAnswerProps = {
  is_correct: boolean;
  answer?: string;
  commentary?: string;
};

export function DialogContentAnswer({
  is_correct,
  answer = "正解の選択肢。ｻﾝﾌﾟﾙﾃｷｽﾄｻﾝﾌﾟﾙﾃｷｽﾄｻﾝﾌﾟﾙﾃｷｽﾄｻﾝﾌﾟﾙﾃｷｽﾄｻﾝﾌﾟﾙﾃｷｽﾄｻﾝﾌﾟﾙﾃｷｽﾄ",
  commentary = "問題の解説が入ります。問題の解説。サンプルテキスト。問題の解説が入ります。問題の解説。サンプルテキスト。問題の解説が入ります。問題の解説。サンプルテキスト。問題の解説が入ります。問題の解説。サンプルテキスト。問題の解説が入ります。問題の解説。サンプルテキスト。問題の解説が入ります。問題の解説。サンプルテキスト。問題の解説が入ります。問題の解説。サンプルテキスト。問題の解説が入ります。問題の解説。サンプルテキスト。問題の解説が入ります。問題の解説。サンプルテキスト。問題の解説が入ります。問題の解説。サンプ",
}: DialogContentAnswerProps) {
  return (
    <AlertDialog.Content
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
          <AlertDialog.Title color="$red9">正解！！</AlertDialog.Title>
        ) : (
          <AlertDialog.Title color="$blue9">残念...</AlertDialog.Title>
        )}
        <AlertDialog.Description>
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
        </AlertDialog.Description>
        <YStack marginTop="$6" gap="$4">
          <Text fontSize="$8" color="$orange10" textAlign="center">この問題は気に入りましたか？？</Text>
          <XStack gap="$10" justifyContent="center">
            <AlertDialog.Action asChild>
              <StyledButton fontSize="$6" theme="blue">お気に入りにする</StyledButton>
            </AlertDialog.Action>
            <AlertDialog.Action asChild>
              <StyledButton fontSize="$6" theme="green">マイページへ</StyledButton>
            </AlertDialog.Action>
          </XStack>
        </YStack>
      </YStack>
    </AlertDialog.Content>
  );
}
