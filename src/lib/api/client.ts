import { refreshTokens, useAuthStore } from "@/features/auth/stores/auth-store";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
const REFRESH_PATH = "/api/v1/auth/refresh";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function extractErrorMessage(res: Response): Promise<string> {
  try {
    const body = await res.json();
    if (typeof body?.detail === "string") return body.detail;
    if (Array.isArray(body?.detail)) {
      return body.detail.map((issue: { msg?: string }) => issue.msg).filter(Boolean).join(", ");
    }
  } catch {
    // レスポンスがJSONでない場合はstatusTextにフォールバックする
  }
  return res.statusText || `リクエストに失敗しました(status: ${res.status})`;
}

export async function apiFetch<T>(path: string, init?: RequestInit, isRetry = false): Promise<T> {
  const accessToken = useAuthStore.getState().accessToken;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...init?.headers,
    },
  });

  if (!res.ok) {
    // accessTokenを送った上での401は「セッション切れ・トークン無効」を意味する
    // (トークンを送っていない401は未ログイン状態そのものなので対象外)。
    // まだリトライしていなければ、まずリフレッシュトークンでの再発行を試み、
    // 成功したら新しいアクセストークンで1回だけリクエストをやり直す(サイレントリフレッシュ)。
    if (res.status === 401 && accessToken && !isRetry && path !== REFRESH_PATH) {
      const refreshed = await refreshTokens();
      if (refreshed) {
        return apiFetch<T>(path, init, true);
      }
      // リフレッシュに失敗した場合はrefreshTokens()内で既にログアウト済み
      throw new ApiError(res.status, await extractErrorMessage(res));
    }

    // リフレッシュを試みなかった/リトライ後も失敗した401は、ログアウト状態に落とす。
    // (protected)配下のページではRequireAuthが自動的に未認証ガードのダイアログを表示する
    // (accessTokenの変化に反応するため)。
    if (res.status === 401 && accessToken) {
      useAuthStore.getState().logout();
    }
    throw new ApiError(res.status, await extractErrorMessage(res));
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json() as Promise<T>;
}
