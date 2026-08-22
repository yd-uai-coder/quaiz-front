"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LayoutListRowMenu } from "@/components/layout/list/LayoutListRowMenu";
import { QuizDeleteConfirmDialog } from "@/components/parts/dialog/QuizDeleteConfirmDialog";
import { LoginRequiredDialog } from "@/components/parts/auth/LoginRequiredDialog";
import { useUserProfile } from "@/lib/hooks/useUserProfile";
import type { QuizRow } from "@/components/parts/quiz/QuizListItemsConfig";

export type QuizRowMenuProps = {
  row: QuizRow;
  /**
   * 削除成功後、呼び出し元の一覧を再取得するためのコールバック。この行が一覧から消えることで
   * 削除確認ダイアログごと自然にアンマウントされる仕組みのため必須(QuizDeleteConfirmDialog参照)。
   */
  onDeleted: () => void;
};

// LayoutListのrowMenuスロット向け。ログインユーザーとクイズの作成者が一致する行だけ
// 編集/削除メニューを出す(所有者チェック+編集/削除の実装をここに集約し、
// LayoutList.tsx自体はクイズ/認証のドメイン知識を持たない汎用部品のままにする)。
export function QuizRowMenu({ row, onDeleted }: QuizRowMenuProps) {
  const { profile } = useUserProfile();
  const router = useRouter();
  const pathname = usePathname();
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [sessionExpiredOpen, setSessionExpiredOpen] = useState(false);

  if (row.created_by_id !== profile?.id) return null;

  return (
    <>
      <LayoutListRowMenu
        onEdit={() => router.push(`/quiz/edit/${row.id}`)}
        onDelete={() => {
          // Menu.Item選択(=Menuを閉じる処理)と、別のAlertDialogを開く処理を同一フレームで
          // 同期させると、モーダル用のスクロール/ポインターロックの取得・解除回数が
          // 合わなくなり、ページ全体のクリックが効かなくなる不具合があった
          // (DropdownMenuの項目選択から別のDialog/AlertDialogを開く際にRadix系UIで
          // 広く知られているパターン)。Menu側の後片付けを完全に終わらせてから
          // AlertDialogを開くよう、1マクロタスク遅延させる。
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
