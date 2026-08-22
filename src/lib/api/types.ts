export type AsyncStatus = "idle" | "loading" | "success" | "error";

export type CategoryRead = {
  id: string;
  name: string;
  created_at: string;
};

export type CategoryRanking = {
  id: string;
  name: string;
  quiz_count: number;
};

export type KeywordRead = {
  id: string;
  keyword: string;
  created_at: string;
};

export type KeywordRanking = {
  id: string;
  keyword: string;
  quiz_count: number;
};

export type DifficultyLevelRead = {
  id: string;
  level: number;
  name: string;
  description: string;
  created_at: string;
};

export type QuizAttemptRead = {
  corrected: boolean;
  is_favorite: boolean;
  review: string | null;
  updated_at: string;
};

export type QuizOptionRead = {
  id: string;
  content: string;
  is_correct: boolean;
};

export type QuizListItem = {
  id: string;
  title: string;
  category: CategoryRead;
  difficulty_level: DifficultyLevelRead;
  keywords: KeywordRead[];
  created_by_id: string;
  created_at: string;
  my_attempt: QuizAttemptRead | null;
};

export type QuizListResponse = {
  items: QuizListItem[];
  total: number;
  page: number;
  limit: number;
};

export type QuizRead = {
  id: string;
  title: string;
  question: string;
  commentary: string;
  category: CategoryRead;
  difficulty_level: DifficultyLevelRead;
  keywords: KeywordRead[];
  options: QuizOptionRead[];
  created_at: string;
  updated_at: string;
  my_attempt: QuizAttemptRead | null;
};

// クイズ生成APIのレスポンス形。QuizReadと違いcategory/keywords/created_at等は含まれない。
export type QuizDetail = {
  id: string;
  title: string;
  question: string;
  commentary: string;
  difficulty_level: DifficultyLevelRead;
  options: QuizOptionRead[];
};

export type QuizUpdateOption = {
  // 指定するとバックエンド側で対象クイズの既存選択肢idと一致するか検証される
  // (GET取得時点と送信時点でのID不整合を防ぐため)。
  id?: string;
  content: string;
  is_correct: boolean;
};

export type QuizUpdateRequest = {
  options: QuizUpdateOption[];
};

export type UserRole = "USER" | "ADMIN";

export type UserRead = {
  email: string;
  display_name: string | null;
  id: string;
  is_active: boolean;
  role: UserRole;
  created_at: string;
};

export type UserSummary = {
  challenged_count: number;
  corrected_count: number;
};

export type TokenPair = {
  access_token: string;
  refresh_token: string;
  token_type: string;
};

export type QuizAttemptResult = {
  corrected: boolean;
  is_favorite: boolean;
};
