"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Dialog, XStack } from "tamagui";
import { StyledButton } from "@/components/ui/primitives/StyledButton";

export type LoginRequiredDialogCloseBehavior = "stay" | "redirectHome";

// ログイン・ユーザー登録への案内ダイアログを表示する
export function LoginRequiredDialog({
  open,
  onClose,
  redirectTo,
  closeBehavior,
}: {
  open: boolean;
  onClose: () => void;
  redirectTo: string;
  closeBehavior: LoginRequiredDialogCloseBehavior;
}) {
  const router = useRouter();
  const query = `?redirect=${encodeURIComponent(redirectTo)}`;

  return (
    <Dialog
      modal
      open={open}
      onOpenChange={(next) => {
        // 閉じられたら後処理を行う
        if (!next) {
          onClose();
          // 指定時はトップページへ退避
          if (closeBehavior === "redirectHome") router.push("/");
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay
          key="overlay"
          transition="quick"
          opacity={0.5}
          enterStyle={{ opacity: 0 }}
          exitStyle={{ opacity: 0 }}
        />
        <Dialog.Content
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
          <Dialog.Title>ログインが必要です</Dialog.Title>
          <Dialog.Description>この先のコンテンツへ進むにはログインが必要です。</Dialog.Description>
          <XStack gap="$3" justifyContent="flex-end">
            <Link href={`/register${query}`} onClick={onClose}>
              <StyledButton>ユーザー登録</StyledButton>
            </Link>
            <Link href={`/login${query}`} onClick={onClose}>
              <StyledButton>ログイン</StyledButton>
            </Link>
          </XStack>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  );
}
