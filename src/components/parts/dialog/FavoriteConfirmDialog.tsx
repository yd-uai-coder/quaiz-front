"use client";

import Link from "next/link";
import { AlertDialog, YStack } from "tamagui";
import { StyledButton } from "@/components/parts/styled/StyledButton";

export type FavoriteConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

// お気に入り登録後、マイページへ進むかどうかの明示的な判断を求める割り込みのため、
// (解答ダイアログとは逆に)AlertDialogを使う。トリガーボタンを持たず外部stateで
// 開閉するため、src/components/parts/auth/LoginRequiredDialog.tsxと同じ構成。
export function FavoriteConfirmDialog({ open, onOpenChange }: FavoriteConfirmDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay
          key="overlay"
          transition="quick"
          opacity={0.5}
          enterStyle={{ opacity: 0 }}
          exitStyle={{ opacity: 0 }}
        />
        <AlertDialog.Content
          key="content"
          bordered
          elevate
          gap="$4"
          padding="$5"
          maxWidth={360}
          transition="quick"
          enterStyle={{ opacity: 0, scale: 0.95, y: 10 }}
          exitStyle={{ opacity: 0, scale: 0.95, y: 10 }}
        >
          <AlertDialog.Title>お気に入りに登録しました</AlertDialog.Title>
          <AlertDialog.Description>マイページへ移動します。</AlertDialog.Description>
          <YStack alignItems="flex-end">
            <Link href="/my-page">
              <StyledButton fontSize="$6" theme="green">マイページへ</StyledButton>
            </Link>
          </YStack>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog>
  );
}
