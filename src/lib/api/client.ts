import { useAuthStore } from "@/features/auth/stores/auth-store";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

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

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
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
    // ログアウト状態に落とすことで、(protected)配下のページではRequireAuthが
    // 自動的に未認証ガードのダイアログを表示する(accessTokenの変化に反応するため)。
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
