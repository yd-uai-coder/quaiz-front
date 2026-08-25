"use client";

import { useState } from "react";
import { AlertDialog, Text, XStack } from "tamagui";
import { StyledButton } from "@/components/ui/primitives/StyledButton";
import { fetchBulkDeleteUsers } from "@/features/admin/api/users";

export type UserBulkDeleteConfirmDialogProps = {
  userIds: string[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: () => void;
};

// 選択中ユーザーの一括削除確認を求め、実行結果に応じて後続処理を呼ぶダイアログ
export function UserBulkDeleteConfirmDialog({
  userIds,
  open,
  onOpenChange,
  onDeleted,
}: UserBulkDeleteConfirmDialogProps) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setDeleting(true);
    setError(null);
    try {
      await fetchBulkDeleteUsers(userIds);
      onOpenChange(false);
      onDeleted();
    } catch (e) {
      setError(e instanceof Error ? e.message : "削除に失敗しました");
    } finally {
      setDeleting(false);
    }
  }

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
          <AlertDialog.Title>{userIds.length}件のユーザーを削除しますか？</AlertDialog.Title>
          <AlertDialog.Description>この操作は取り消せません。</AlertDialog.Description>
          {error ? <Text color="$red9">{error}</Text> : null}
          <XStack gap="$3" justifyContent="flex-end">
            <AlertDialog.Cancel asChild>
              <StyledButton disabled={deleting}>キャンセル</StyledButton>
            </AlertDialog.Cancel>
            <StyledButton theme="red" disabled={deleting} onPress={handleDelete}>
              {deleting ? "削除中..." : "削除する"}
            </StyledButton>
          </XStack>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog>
  );
}
