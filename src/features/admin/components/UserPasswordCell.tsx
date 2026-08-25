"use client";

import { useState } from "react";
import { Dialog, Text, XStack, YStack } from "tamagui";
import { StyledButton } from "@/components/ui/primitives/StyledButton";
import InputPassword from "@/components/ui/form/InputPassword";
import { fetchUpdateUser } from "@/features/admin/api/users";

export type UserPasswordCellProps = {
  userId: string;
};

// 「パスワード変更」ボタン押下でダイアログを開き、新パスワードのみ入力させる。
// admin/usersの一覧は自分自身を除外しているため(ADMINが他人を変更するケースのみ)、
// current_passwordは常に不要。
export function UserPasswordCell({ userId }: UserPasswordCellProps) {
  const [open, setOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function resetAndClose() {
    setNewPassword("");
    setError(null);
    setOpen(false);
  }

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      await fetchUpdateUser(userId, { password: newPassword });
      resetAndClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "パスワード変更に失敗しました");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog modal open={open} onOpenChange={(next) => (next ? setOpen(true) : resetAndClose())}>
      <Dialog.Trigger asChild>
        <StyledButton size="$2">パスワード変更</StyledButton>
      </Dialog.Trigger>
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
          <Dialog.Title>パスワードを変更</Dialog.Title>
          <YStack gap="$2">
            <InputPassword
              label="新しいパスワード"
              labelWidth={140}
              width="100%"
              value={newPassword}
              onChangeText={setNewPassword}
            />
          </YStack>
          {error ? <Text color="$red9">{error}</Text> : null}
          <XStack gap="$3" justifyContent="flex-end">
            <StyledButton disabled={saving} onPress={resetAndClose}>
              キャンセル
            </StyledButton>
            <StyledButton disabled={saving || !newPassword} onPress={handleSave}>
              {saving ? "保存中..." : "保存"}
            </StyledButton>
          </XStack>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  );
}
