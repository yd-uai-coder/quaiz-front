import { create } from "zustand";
import { persist } from "zustand/middleware";
import { fetchLogin, fetchLogout, fetchRefresh } from "@/features/auth/api/auth";
import type { AsyncStatus } from "@/lib/api/types";
import { useUserStore } from "@/features/auth/stores/user-store";

type AuthStore = {
  accessToken: string | null;
  refreshToken: string | null;
  status: AsyncStatus;
  error: string | null;
  login: (displayName: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
};

// アクセストークンの有効期限切れの何秒前にサイレントリフレッシュを走らせるか
const SILENT_REFRESH_MARGIN_SECONDS = 60;

// リロード後もログイン状態を維持するため、トークンのみlocalStorageへ永続化する
// (status/errorは一時的なUI状態のため保存しない)。
export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      accessToken: null,
      refreshToken: null,
      status: "idle",
      error: null,
      // ユーザー名/パスワードでログインしトークンを保存する
      login: async (displayName, password) => {
        set({ status: "loading", error: null });
        try {
          const tokens = await fetchLogin({ display_name: displayName, password });
          set({ accessToken: tokens.access_token, refreshToken: tokens.refresh_token, status: "success" });
          scheduleSilentRefresh(tokens.access_token);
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
        scheduleSilentRefresh(null);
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
    {
      name: "quaiz-auth",
      partialize: (state) => ({ accessToken: state.accessToken, refreshToken: state.refreshToken }),
      // ページ読み込み直後、localStorageから復元したトークンに対してもサイレントリフレッシュの
      // タイマーを仕掛け直す(ログイン直後の場合はlogin()側で既にスケジュール済み)。
      onRehydrateStorage: () => (state) => {
        if (state?.accessToken) scheduleSilentRefresh(state.accessToken);
      },
    }
  )
);

let refreshTimer: ReturnType<typeof setTimeout> | null = null;
let refreshPromise: Promise<boolean> | null = null;

// JWTのexp(秒)をデコードする。署名検証はしない(有効期限の目安を読むだけの用途のため)。
function decodeJwtExpMs(token: string): number | null {
  try {
    const payload = token.split(".")[1];
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = JSON.parse(atob(normalized)) as { exp?: number };
    return typeof json.exp === "number" ? json.exp * 1000 : null;
  } catch {
    return null;
  }
}

// 次回のサイレントリフレッシュのタイマーを(再)設定する。accessTokenがnullなら解除するのみ。
function scheduleSilentRefresh(accessToken: string | null): void {
  if (refreshTimer) {
    clearTimeout(refreshTimer);
    refreshTimer = null;
  }
  if (!accessToken) return;

  const expMs = decodeJwtExpMs(accessToken);
  if (expMs === null) return;

  const delay = Math.max(expMs - Date.now() - SILENT_REFRESH_MARGIN_SECONDS * 1000, 0);
  refreshTimer = setTimeout(() => {
    void refreshTokens();
  }, delay);
}

// リフレッシュトークンをローテーションしつつアクセストークンを再発行する。
// 複数箇所から同時に呼ばれても実際のリフレッシュ処理は1回にまとめる(多重リフレッシュ防止)。
export function refreshTokens(): Promise<boolean> {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    const currentRefreshToken = useAuthStore.getState().refreshToken;
    if (!currentRefreshToken) return false;

    try {
      const tokens = await fetchRefresh(currentRefreshToken);
      useAuthStore.setState({ accessToken: tokens.access_token, refreshToken: tokens.refresh_token });
      scheduleSilentRefresh(tokens.access_token);
      return true;
    } catch {
      await useAuthStore.getState().logout();
      return false;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}
