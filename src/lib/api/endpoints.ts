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

export function fetchLogin(body: LoginRequest): Promise<TokenPair> {
  return apiFetch<TokenPair>("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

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

export function fetchRegister(body: RegisterRequest): Promise<UserRead> {
  return apiFetch<UserRead>("/api/v1/auth/register", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function fetchCategories(): Promise<CategoryRead[]> {
  return apiFetch<CategoryRead[]>("/api/v1/categories");
}

export function fetchCategoryRanking(limit?: number): Promise<CategoryRanking[]> {
  const qs = limit !== undefined ? `?limit=${limit}` : "";
  return apiFetch<CategoryRanking[]>(`/api/v1/categories/ranking${qs}`);
}

export function fetchKeywords(): Promise<KeywordRead[]> {
  return apiFetch<KeywordRead[]>("/api/v1/keywords");
}

export function fetchKeywordRanking(limit?: number): Promise<KeywordRanking[]> {
  const qs = limit !== undefined ? `?limit=${limit}` : "";
  return apiFetch<KeywordRanking[]>(`/api/v1/keywords/ranking${qs}`);
}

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

function buildQuizListQuery(params?: QuizListParams): string {
  if (!params) return "";
  const query = new URLSearchParams();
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

export function fetchQuizzes(params?: QuizListParams): Promise<QuizListResponse> {
  return apiFetch<QuizListResponse>(`/api/v1/quizzes${buildQuizListQuery(params)}`);
}

export function fetchQuiz(id: string): Promise<QuizRead> {
  return apiFetch<QuizRead>(`/api/v1/quizzes/${id}`);
}

export function fetchDeleteQuiz(id: string): Promise<void> {
  return apiFetch<void>(`/api/v1/quizzes/${id}`, { method: "DELETE" });
}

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

export function fetchSubmitAttempt(quizId: string, body: QuizAttemptRequest): Promise<QuizAttemptResult> {
  return apiFetch<QuizAttemptResult>(`/api/v1/quizzes/${quizId}/attempts`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function fetchUserProfile(): Promise<UserRead> {
  return apiFetch<UserRead>("/api/v1/users/profile");
}

export function fetchUserSummary(): Promise<UserSummary> {
  return apiFetch<UserSummary>("/api/v1/users/profile/summary");
}
