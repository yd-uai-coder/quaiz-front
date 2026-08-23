import { create } from "zustand";
import { persist } from "zustand/middleware";
import { fetchLogin, fetchLogout } from "@/features/auth/api/auth";
import type { AsyncStatus } from "@/lib/api/types";
import { useUserStore } from "@/features/auth/stores/user-store";

type AuthStore = {
  accessToken: string | null;
  refreshToken: string | null;
  status: AsyncStatus;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
};

// リロード後もログイン状態を維持するため、トークンのみlocalStorageへ永続化する
// (status/errorは一時的なUI状態のため保存しない)。
export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      accessToken: null,
      refreshToken: null,
      status: "idle",
      error: null,
      // メール/パスワードでログインしトークンを保存する
      login: async (email, password) => {
        set({ status: "loading", error: null });
        try {
          const tokens = await fetchLogin({ email, password });
          set({ accessToken: tokens.access_token, refreshToken: tokens.refresh_token, status: "success" });
          useUserStore.getState().resetProfile();
          return true;
        } catch (e) {
          set({ status: "error", error: e instanceof Error ? e.message : "ログインに失敗しました" });
          return false;
        }
      },
      // トークンを破棄しサーバー側もログアウトさせる
      logout: async () => {
        const refreshToken = get().refreshToken;
        set({ accessToken: null, refreshToken: null, status: "idle", error: null });
        useUserStore.getState().resetProfile();
        // リフレッシュトークンがあればサーバーも失効させる
        if (refreshToken) {
          try {
            await fetchLogout(refreshToken);
          } catch {
            // ログアウトはベストエフォート。サーバー側の失効に失敗してもクライアントは
            // 既にトークンを破棄済みなので、ユーザー体験としては問題ない。
          }
        }
      },
    }),
    { name: "quaiz-auth", partialize: (state) => ({ accessToken: state.accessToken, refreshToken: state.refreshToken }) }
  )
);
