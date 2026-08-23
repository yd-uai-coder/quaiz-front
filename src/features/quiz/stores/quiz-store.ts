import { create } from "zustand";
import {
  fetchGenerateQuiz,
  fetchQuiz,
  fetchQuizzes,
  fetchUpdateQuiz,
  type QuizGenerateRequest,
  type QuizListParams,
} from "@/features/quiz/api/quizzes";
import type { AsyncStatus } from "@/lib/api/types";
import type {
  QuizDetail,
  QuizListItem,
  QuizRead,
  QuizUpdateRequest,
} from "@/features/quiz/api/types";

type QuizStore = {
  list: QuizListItem[];
  listTotal: number;
  listPage: number;
  listLimit: number;
  listStatus: AsyncStatus;
  listError: string | null;
  fetchList: (params?: QuizListParams) => Promise<void>;

  detailById: Record<string, QuizRead>;
  detailStatus: AsyncStatus;
  detailError: string | null;
  fetchDetail: (id: string) => Promise<void>;

  generated: QuizDetail | null;
  generateStatus: AsyncStatus;
  generateError: string | null;
  generateQuiz: (body: QuizGenerateRequest) => Promise<boolean>;

  updateStatus: AsyncStatus;
  updateError: string | null;
  updateQuiz: (id: string, body: QuizUpdateRequest) => Promise<boolean>;

  // マイページの3セクション(つくったクイズ/お気に入り/間違えた問題)用。
  // 3つとも同時に画面へ出るため、上のlist/listStatusを共用すると互いの結果を
  // 上書きしてしまう。セクションごとに独立したスロットを持つ。
  myQuizzes: QuizListItem[];
  myQuizzesStatus: AsyncStatus;
  myQuizzesError: string | null;
  fetchMyQuizzes: (limit?: number) => Promise<void>;

  favoriteQuizzes: QuizListItem[];
  favoriteQuizzesStatus: AsyncStatus;
  favoriteQuizzesError: string | null;
  fetchFavoriteQuizzes: (limit?: number) => Promise<void>;

  missedQuizzes: QuizListItem[];
  missedQuizzesStatus: AsyncStatus;
  missedQuizzesError: string | null;
  fetchMissedQuizzes: (limit?: number) => Promise<void>;

  // マイページのカテゴリ分布グラフ用。「回答済み全件」を返すAPIが無いため、
  // corrected:true/falseの2回のfetchを結合して近似する(limitを超える回答履歴が
  // ある場合は不完全になる)。
  answeredQuizzes: QuizListItem[];
  answeredQuizzesStatus: AsyncStatus;
  answeredQuizzesError: string | null;
  fetchAnsweredQuizzes: (limit?: number) => Promise<void>;

  // サイドバーの「新着クイズ」用。サイドバーは/quizページ(独自にlist/fetchListを使う)にも
  // 同時に表示されるため、上のlist/listStatusを共用すると互いの結果を上書きしてしまう。
  // my-pageの3セクションと同じ理由で専用スロットを持つ。
  latestQuizzes: QuizListItem[];
  latestQuizzesStatus: AsyncStatus;
  latestQuizzesError: string | null;
  fetchLatestQuizzes: (limit?: number) => Promise<void>;
};

export const useQuizStore = create<QuizStore>((set, get) => ({
  list: [],
  listTotal: 0,
  listPage: 1,
  listLimit: 0,
  listStatus: "idle",
  listError: null,
  fetchList: async (params) => {
    if (get().listStatus === "loading") return;
    set({ listStatus: "loading", listError: null });
    try {
      const res = await fetchQuizzes(params);
      set({
        list: res.items,
        listTotal: res.total,
        listPage: res.page,
        listLimit: res.limit,
        listStatus: "success",
      });
    } catch (e) {
      set({ listStatus: "error", listError: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },

  detailById: {},
  detailStatus: "idle",
  detailError: null,
  fetchDetail: async (id) => {
    set({ detailStatus: "loading", detailError: null });
    try {
      const quiz = await fetchQuiz(id);
      set((state) => ({
        detailById: { ...state.detailById, [id]: quiz },
        detailStatus: "success",
      }));
    } catch (e) {
      set({ detailStatus: "error", detailError: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },

  generated: null,
  generateStatus: "idle",
  generateError: null,
  generateQuiz: async (body) => {
    if (get().generateStatus === "loading") return false;
    set({ generateStatus: "loading", generateError: null });
    try {
      const generated = await fetchGenerateQuiz(body);
      set({ generated, generateStatus: "success" });
      return true;
    } catch (e) {
      set({ generateStatus: "error", generateError: e instanceof Error ? e.message : "生成に失敗しました" });
      return false;
    }
  },

  updateStatus: "idle",
  updateError: null,
  updateQuiz: async (id, body) => {
    if (get().updateStatus === "loading") return false;
    set({ updateStatus: "loading", updateError: null });
    try {
      await fetchUpdateQuiz(id, body);
      set({ updateStatus: "success" });
      // detailByIdが更新前の内容をキャッシュしたままだと、保存後にクイズ詳細ページへ
      // 遷移してもuseQuiz()が再取得せず古い選択肢を表示し続けてしまうため、
      // 該当エントリだけをここで最新化する。detailStatus/detailErrorには触れない
      // (fetchDetail()を使うと編集ページ自身のuseQuiz()がそれを拾い、保存直後に
      // フォームが一瞬「読み込み中...」に切り替わるちらつきが出るため)。
      try {
        const refreshed = await fetchQuiz(id);
        set((state) => ({ detailById: { ...state.detailById, [id]: refreshed } }));
      } catch {
        // このリフレッシュに失敗しても更新自体(PATCH)は成功しているので無視する
      }
      return true;
    } catch (e) {
      set({ updateStatus: "error", updateError: e instanceof Error ? e.message : "更新に失敗しました" });
      return false;
    }
  },

  myQuizzes: [],
  myQuizzesStatus: "idle",
  myQuizzesError: null,
  fetchMyQuizzes: async (limit) => {
    if (get().myQuizzesStatus === "loading") return;
    set({ myQuizzesStatus: "loading", myQuizzesError: null });
    try {
      const res = await fetchQuizzes({ mine: true, limit });
      set({ myQuizzes: res.items, myQuizzesStatus: "success" });
    } catch (e) {
      set({ myQuizzesStatus: "error", myQuizzesError: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },

  favoriteQuizzes: [],
  favoriteQuizzesStatus: "idle",
  favoriteQuizzesError: null,
  fetchFavoriteQuizzes: async (limit) => {
    if (get().favoriteQuizzesStatus === "loading") return;
    set({ favoriteQuizzesStatus: "loading", favoriteQuizzesError: null });
    try {
      const res = await fetchQuizzes({ favorite: true, limit });
      set({ favoriteQuizzes: res.items, favoriteQuizzesStatus: "success" });
    } catch (e) {
      set({
        favoriteQuizzesStatus: "error",
        favoriteQuizzesError: e instanceof Error ? e.message : "取得に失敗しました",
      });
    }
  },

  missedQuizzes: [],
  missedQuizzesStatus: "idle",
  missedQuizzesError: null,
  fetchMissedQuizzes: async (limit) => {
    if (get().missedQuizzesStatus === "loading") return;
    set({ missedQuizzesStatus: "loading", missedQuizzesError: null });
    try {
      const res = await fetchQuizzes({ corrected: false, limit });
      set({ missedQuizzes: res.items, missedQuizzesStatus: "success" });
    } catch (e) {
      set({
        missedQuizzesStatus: "error",
        missedQuizzesError: e instanceof Error ? e.message : "取得に失敗しました",
      });
    }
  },

  answeredQuizzes: [],
  answeredQuizzesStatus: "idle",
  answeredQuizzesError: null,
  fetchAnsweredQuizzes: async (limit) => {
    if (get().answeredQuizzesStatus === "loading") return;
    set({ answeredQuizzesStatus: "loading", answeredQuizzesError: null });
    try {
      const [correctedRes, missedRes] = await Promise.all([
        fetchQuizzes({ corrected: true, limit }),
        fetchQuizzes({ corrected: false, limit }),
      ]);
      set({ answeredQuizzes: [...correctedRes.items, ...missedRes.items], answeredQuizzesStatus: "success" });
    } catch (e) {
      set({
        answeredQuizzesStatus: "error",
        answeredQuizzesError: e instanceof Error ? e.message : "取得に失敗しました",
      });
    }
  },

  latestQuizzes: [],
  latestQuizzesStatus: "idle",
  latestQuizzesError: null,
  fetchLatestQuizzes: async (limit) => {
    if (get().latestQuizzesStatus === "loading") return;
    set({ latestQuizzesStatus: "loading", latestQuizzesError: null });
    try {
      const res = await fetchQuizzes({ limit });
      set({ latestQuizzes: res.items, latestQuizzesStatus: "success" });
    } catch (e) {
      set({
        latestQuizzesStatus: "error",
        latestQuizzesError: e instanceof Error ? e.message : "取得に失敗しました",
      });
    }
  },
}));
