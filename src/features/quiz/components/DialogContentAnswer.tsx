"use client";

import Link from "next/link";
import { Dialog, Label, Text, XStack, YStack } from "tamagui";
import { StyledButton } from "@/components/ui/primitives/StyledButton";

export type DialogContentAnswerProps = {
  is_correct: boolean;
  answer: string;
  commentary: string;
  difficultyLevelName?: string;
  onFavorite?: () => void;
  isAuthenticated: boolean;
  redirectTo: string;
};

// 正誤・解説とお気に入り導線を表示する回答結果ダイアログの中身
export function DialogContentAnswer({
  is_correct,
  answer,
  commentary,
  difficultyLevelName,
  onFavorite,
  isAuthenticated,
  redirectTo,
}: DialogContentAnswerProps) {
  const redirectQuery = `?redirect=${encodeURIComponent(redirectTo)}`;
  return (
    <Dialog.Content
      elevate
      key="content"
      onPointerDownOutside={(e) => e.preventDefault()}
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
      maxWidth={400}
      padding="$4"
      $md={{padding:"$10",maxWidth:"900px"}}
    >
      <YStack gap="$4">
        {/* 正解/不正解でタイトルを切替 */}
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
          {/* 難易度名があれば表示 */}
          {difficultyLevelName ? (
            <Text display="block" marginTop="$6" color="$color11" fontSize="$5">
              この問題のレベル：{difficultyLevelName}
            </Text>
          ) : null}
        </Dialog.Description>
        <YStack marginTop="$4" gap="$4">
          <Text fontSize="$8" color="$orange10" textAlign="center">この問題は気に入りましたか？？</Text>
          {/* 認証状態でお気に入り導線を切替 */}
          {isAuthenticated ? (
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
          ) : (
            <>
              <Text textAlign="center">ユーザー登録するとお気に入り登録が可能です。</Text>
              <XStack gap="$6" justifyContent="center" paddingHorizontal="$4">
                <Link href={`/register${redirectQuery}`}>
                  <StyledButton fontSize="$6" theme="blue">ユーザー登録</StyledButton>
                </Link>
                <Link href={`/login${redirectQuery}`}>
                  <StyledButton fontSize="$6" theme="green">ログイン</StyledButton>
                </Link>
                <Dialog.Close asChild>
                  <StyledButton fontSize="$6">閉じる</StyledButton>
                </Dialog.Close>
              </XStack>
            </>
          )}
        </YStack>
      </YStack>
    </Dialog.Content>
  );
}
