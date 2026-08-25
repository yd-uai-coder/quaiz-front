"use client";

import { useState, type ReactNode } from "react";
import { RequireAuth } from "@/features/auth/components/RequireAuth";
import { useUserProfile } from "@/features/auth/hooks/useUserProfile";
import { AdminRequiredDialog } from "@/features/admin/components/AdminRequiredDialog";

// ログイン済みだがADMINでないユーザーには案内ダイアログを表示してからトップページへ退避する
function RequireAdminRole({ children }: { children: ReactNode }) {
  const { profile, status } = useUserProfile();
  const [open, setOpen] = useState(true);

  // プロフィール取得中は何も表示しない
  if (status !== "success") return null;

  // ADMINでなければ案内ダイアログを表示する(RequireAuthが未ログイン時にLoginRequiredDialogを
  // 表示するのと同じ形。ダイアログが閉じられたタイミングでトップページへ遷移する)
  if (profile?.role !== "ADMIN") {
    return <AdminRequiredDialog open={open} onClose={() => setOpen(false)} />;
  }

  return <>{children}</>;
}

// 未ログインならログイン必須ダイアログ、ログイン済みでもADMINでなければ管理者専用ダイアログを表示する
export function RequireAdmin({ children }: { children: ReactNode }) {
  return (
    <RequireAuth>
      <RequireAdminRole>{children}</RequireAdminRole>
    </RequireAuth>
  );
}
