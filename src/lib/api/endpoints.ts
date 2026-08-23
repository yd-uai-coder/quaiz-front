import { apiFetch } from "@/lib/api/client";
import type {
  CategoryRanking,
  CategoryRead,
  DifficultyLevelRead,
  KeywordRanking,
  KeywordRead,
  QuizAttemptResult,
  QuizDetail,
  QuizListResponse,
  QuizRead,
  QuizUpdateRequest,
  TokenPair,
  UserRead,
  UserSummary,
} from "@/lib/api/types";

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

// カテゴリー一覧を取得する
export function fetchCategories(): Promise<CategoryRead[]> {
  return apiFetch<CategoryRead[]>("/api/v1/categories");
}

// 人気カテゴリーランキングを取得する
export function fetchCategoryRanking(limit?: number): Promise<CategoryRanking[]> {
  const qs = limit !== undefined ? `?limit=${limit}` : "";
  return apiFetch<CategoryRanking[]>(`/api/v1/categories/ranking${qs}`);
}

// キーワード一覧を取得する
export function fetchKeywords(): Promise<KeywordRead[]> {
  return apiFetch<KeywordRead[]>("/api/v1/keywords");
}

// 人気キーワードランキングを取得する
export function fetchKeywordRanking(limit?: number): Promise<KeywordRanking[]> {
  const qs = limit !== undefined ? `?limit=${limit}` : "";
  return apiFetch<KeywordRanking[]>(`/api/v1/keywords/ranking${qs}`);
}

// 難易度レベル一覧を取得する
export function fetchDifficultyLevels(): Promise<DifficultyLevelRead[]> {
  return apiFetch<DifficultyLevelRead[]>("/api/v1/difficulty-levels");
}

export type QuizListParams = {
  categoryId?: string;
  keyword?: string;
  mine?: boolean;
  favorite?: boolean;
  corrected?: boolean;
  page?: number;
  limit?: number;
};

// クイズ一覧取得用のクエリ文字列を組み立てる
function buildQuizListQuery(params?: QuizListParams): string {
  // 条件未指定なら空クエリ
  if (!params) return "";
  const query = new URLSearchParams();
  // 指定されたフィールドのみクエリに追加する
  if (params.categoryId) query.set("category_id", params.categoryId);
  if (params.keyword) query.set("keyword", params.keyword);
  if (params.mine !== undefined) query.set("mine", String(params.mine));
  if (params.favorite !== undefined) query.set("favorite", String(params.favorite));
  if (params.corrected !== undefined) query.set("corrected", String(params.corrected));
  if (params.page !== undefined) query.set("page", String(params.page));
  if (params.limit !== undefined) query.set("limit", String(params.limit));
  const qs = query.toString();
  return qs ? `?${qs}` : "";
}

// 条件付きでクイズ一覧を取得する
export function fetchQuizzes(params?: QuizListParams): Promise<QuizListResponse> {
  return apiFetch<QuizListResponse>(`/api/v1/quizzes${buildQuizListQuery(params)}`);
}

// 指定IDのクイズ詳細を取得する
export function fetchQuiz(id: string): Promise<QuizRead> {
  return apiFetch<QuizRead>(`/api/v1/quizzes/${id}`);
}

// 指定IDのクイズを削除する
export function fetchDeleteQuiz(id: string): Promise<void> {
  return apiFetch<void>(`/api/v1/quizzes/${id}`, { method: "DELETE" });
}

// クイズの内容を更新する
export function fetchUpdateQuiz(id: string, body: QuizUpdateRequest): Promise<void> {
  return apiFetch<void>(`/api/v1/quizzes/${id}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });
}

export type QuizGenerateRequest = {
  category_id: string;
  difficulty_level_id: string | null;
  keywords: string[];
};

// 条件を指定してクイズを自動生成する
export function fetchGenerateQuiz(body: QuizGenerateRequest): Promise<QuizDetail> {
  return apiFetch<QuizDetail>("/api/v1/quizzes/generate", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export type QuizAttemptRequest = {
  corrected: boolean;
  // 明示的にfalseやnullを送るのではなく、キー自体を省略してバックエンドに
  // 「未指定(None)」として受け取らせるためoptionalにしている。
  favorite?: boolean;
  review?: string;
};

// クイズの回答結果(正誤・お気に入り)を送信する
export function fetchSubmitAttempt(quizId: string, body: QuizAttemptRequest): Promise<QuizAttemptResult> {
  return apiFetch<QuizAttemptResult>(`/api/v1/quizzes/${quizId}/attempts`, {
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
