"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/features/auth/stores/auth-store";
import { useUserStore } from "@/features/auth/stores/user-store";

// 認証済みユーザーのプロフィールを取得する
export function useUserProfile() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const logout = useAuthStore((s) => s.logout);
  const { profile, profileStatus, profileError, fetchProfile } = useUserStore();

  useEffect(() => {
    // 未取得かつ認証済みの場合のみ取得する
    if (accessToken && profileStatus === "idle") fetchProfile();
  }, [accessToken, profileStatus, fetchProfile]);

  useEffect(() => {
    // 取得失敗時はログアウト扱いにする
    if (profileStatus === "error") logout();
  }, [profileStatus, logout]);

  return { profile, status: profileStatus, error: profileError };
}
