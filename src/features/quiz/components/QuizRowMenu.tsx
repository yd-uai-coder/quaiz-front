"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LayoutListRowMenu } from "@/components/ui/layout-blocks/LayoutListRowMenu";
import { QuizDeleteConfirmDialog } from "@/features/quiz/components/QuizDeleteConfirmDialog";
import { LoginRequiredDialog } from "@/features/auth/components/LoginRequiredDialog";
import { useUserProfile } from "@/features/auth/hooks/useUserProfile";
import type { QuizRow } from "@/features/quiz/components/QuizListItemsConfig";

export type QuizRowMenuProps = {
  row: QuizRow;
  /**
   * 削除成功後、呼び出し元の一覧を再取得するためのコールバック。この行が一覧から消えることで
   * 削除確認ダイアログごと自然にアンマウントされる仕組みのため必須(QuizDeleteConfirmDialog参照)。
   */
  onDeleted: () => void;
};

// 作成者本人またはADMINにのみ編集/削除メニューを表示する行メニュー
export function QuizRowMenu({ row, onDeleted }: QuizRowMenuProps) {
  const { profile } = useUserProfile();
  const router = useRouter();
  const pathname = usePathname();
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [sessionExpiredOpen, setSessionExpiredOpen] = useState(false);

  // 作成者本人でもADMINでもなければ何も表示しない
  const isOwner = row.created_by_id === profile?.id;
  const isAdmin = profile?.role === "ADMIN";
  if (!isOwner && !isAdmin) return null;

  return (
    <>
      <LayoutListRowMenu
        onEdit={() => router.push(`/quiz/edit/${row.id}`)}
        onDelete={() => {
          // メニューを閉じてから確認ダイアログを開く
          setTimeout(() => setDeleteConfirmOpen(true), 0);
        }}
      />
      <QuizDeleteConfirmDialog
        quizId={row.id}
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        onDeleted={onDeleted}
        onAuthError={() => setSessionExpiredOpen(true)}
      />
      <LoginRequiredDialog
        open={sessionExpiredOpen}
        onClose={() => setSessionExpiredOpen(false)}
        redirectTo={pathname}
        closeBehavior="stay"
      />
    </>
  );
}
