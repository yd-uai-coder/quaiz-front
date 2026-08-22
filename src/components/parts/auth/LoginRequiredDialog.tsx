"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Dialog, XStack } from "tamagui";
import { StyledButton } from "@/components/parts/styled/StyledButton";

export type LoginRequiredDialogCloseBehavior = "stay" | "redirectHome";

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
        if (!next) {
          onClose();
          // stay: 現在地に留まるだけ。redirectHome: 中身の無いページを残さずトップへ退避。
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
