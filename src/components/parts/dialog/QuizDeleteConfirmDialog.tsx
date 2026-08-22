"use client";

import { useState } from "react";
import { AlertDialog, Text, XStack } from "tamagui";
import { StyledButton } from "@/components/parts/styled/StyledButton";
import { ApiError } from "@/lib/api/client";
import { fetchDeleteQuiz } from "@/lib/api/endpoints";

export type QuizDeleteConfirmDialogProps = {
  quizId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /**
   * 削除成功時に呼ぶ(呼び出し元の一覧再取得を想定)。この行自体が一覧から消えることで
   * このダイアログもろとも自然にアンマウントされるため、成功時にこちら側からonOpenChange(false)は
   * 呼ばない(呼ぶとRadix側の閉じるアニメーション/後片付けと、一覧再取得によるアンマウントが
   * 競合し、モーダルのスクロール/ポインターロックが解除されないまま残ってページ全体の
   * クリックが効かなくなるバグの原因になっていた)。そのためこのpropは必須にしている。
   */
  onDeleted: () => void;
  onAuthError?: () => void;
};

// 削除は取り消せない操作の実行可否を明示的に判断させる割り込みのため、
// (解答ダイアログとは逆に)AlertDialogを使う(src/components/parts/dialog/FavoriteConfirmDialog.tsxと同じ理由)。
export function QuizDeleteConfirmDialog({
  quizId,
  open,
  onOpenChange,
  onDeleted,
  onAuthError,
}: QuizDeleteConfirmDialogProps) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setDeleting(true);
    setError(null);
    try {
      await fetchDeleteQuiz(quizId);
      onDeleted();
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        onOpenChange(false);
        onAuthError?.();
      } else {
        setError(e instanceof Error ? e.message : "削除に失敗しました");
      }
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
          <AlertDialog.Title>削除しますか？</AlertDialog.Title>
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
