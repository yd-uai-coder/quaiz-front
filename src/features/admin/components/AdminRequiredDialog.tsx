"use client";

import { useRouter } from "next/navigation";
import { Dialog, XStack } from "tamagui";
import { StyledButton } from "@/components/ui/primitives/StyledButton";

// ADMIN専用ページに非ADMINユーザーがアクセスした際の案内ダイアログ
export function AdminRequiredDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();

  function closeAndRedirect() {
    onClose();
    router.push("/");
  }

  return (
    <Dialog
      modal
      open={open}
      onOpenChange={(next) => {
        // 閉じられたら(オーバーレイクリック・Escapeも含めて)トップページへ退避する
        if (!next) closeAndRedirect();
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
          <Dialog.Title>アクセスできません</Dialog.Title>
          <Dialog.Description>このページは管理者専用です。</Dialog.Description>
          <XStack gap="$3" justifyContent="flex-end">
            <StyledButton onPress={closeAndRedirect}>OK</StyledButton>
          </XStack>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  );
}
