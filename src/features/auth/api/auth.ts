import { apiFetch } from "@/lib/api/client";
import type { TokenPair, UserRead, UserSummary } from "@/features/auth/api/types";

export type LoginRequest = {
  email: string;
  password: string;
};

// メール/パスワードでログインしトークンを取得する
export function fetchLogin(body: LoginRequest): Promise<TokenPair> {
  return apiFetch<TokenPair>("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

// リフレッシュトークンを失効させログアウトする
export function fetchLogout(refreshToken: string): Promise<void> {
  return apiFetch<void>("/api/v1/auth/logout", {
    method: "POST",
    body: JSON.stringify({ refresh_token: refreshToken }),
  });
}

export type RegisterRequest = {
  email: string;
  password: string;
  display_name?: string;
};

// 新規ユーザーを登録する
export function fetchRegister(body: RegisterRequest): Promise<UserRead> {
  return apiFetch<UserRead>("/api/v1/auth/register", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

// ログイン中ユーザーのプロフィールを取得する
export function fetchUserProfile(): Promise<UserRead> {
  return apiFetch<UserRead>("/api/v1/users/profile");
}

// ユーザーの正解数/回答数の集計を取得する
export function fetchUserSummary(): Promise<UserSummary> {
  return apiFetch<UserSummary>("/api/v1/users/profile/summary");
}
