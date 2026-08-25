import { apiFetch } from "@/lib/api/client";
import type { UserRead, UserRole } from "@/features/auth/api/types";

export type UserUpdateRequest = {
  display_name?: string;
  role?: UserRole;
  password?: string;
  current_password?: string;
};

// 全ユーザー一覧を取得する(ADMIN専用)
export function fetchUsers(): Promise<UserRead[]> {
  return apiFetch<UserRead[]>("/api/v1/users");
}

// ユーザー情報(display_name/role/password)を変更する
export function fetchUpdateUser(userId: string, body: UserUpdateRequest): Promise<void> {
  return apiFetch<void>(`/api/v1/users/${userId}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });
}

// ユーザーを削除する
export function fetchDeleteUser(userId: string): Promise<void> {
  return apiFetch<void>(`/api/v1/users/${userId}`, { method: "DELETE" });
}

// 複数ユーザーを一括削除する(ADMIN専用)
export function fetchBulkDeleteUsers(userIds: string[]): Promise<void> {
  return apiFetch<void>("/api/v1/users/bulk-delete", {
    method: "POST",
    body: JSON.stringify({ user_ids: userIds }),
  });
}
