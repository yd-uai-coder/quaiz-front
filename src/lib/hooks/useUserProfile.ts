"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/lib/stores/auth-store";
import { useUserStore } from "@/lib/stores/user-store";

// カテゴリ/キーワード等の公開APIと違い、プロフィール取得は認証必須のため
// accessTokenが無い間はfetchしない(useAutoFetchは認証状態を見ないため使えない)。
// 取得が"error"になった場合(トークン切れ・無効)は自動リフレッシュを実装していない
// ため、単にログアウト扱いに落とす。
export function useUserProfile() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const logout = useAuthStore((s) => s.logout);
  const { profile, profileStatus, profileError, fetchProfile } = useUserStore();

  useEffect(() => {
    if (accessToken && profileStatus === "idle") fetchProfile();
  }, [accessToken, profileStatus, fetchProfile]);

  useEffect(() => {
    if (profileStatus === "error") logout();
  }, [profileStatus, logout]);

  return { profile, status: profileStatus, error: profileError };
}
