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
import { isCacheFresh } from "@/lib/api/cache";
import type {
  QuizDetail,
  QuizListItem,
  QuizRead,
  QuizUpdateRequest,
} from "@/features/quiz/api/types";

type FetchOptions = { force?: boolean };

type QuizStore = {
  list: QuizListItem[];
  listTotal: number;
  listPage: number;
  listLimit: number;
  listStatus: AsyncStatus;
  listError: string | null;
  listFetchedAt: number | null;
  listLastKey: string | null;
  fetchList: (params?: QuizListParams, options?: FetchOptions) => Promise<void>;

  detailById: Record<string, QuizRead>;
  detailStatus: AsyncStatus;
  detailError: string | null;
  fetchDetail: (id: string) => Promise<void>;

  generated: QuizDetail | null;
  generateStatus: AsyncStatus;
  generateError: string | null;
  generateQuiz: (body: QuizGenerateRequest) => Promise<boolean>;
  resetGenerate: () => void;

  updateStatus: AsyncStatus;
  updateError: string | null;
  updateQuiz: (id: string, body: QuizUpdateRequest) => Promise<boolean>;

  // マイページの3セクション(つくったクイズ/お気に入り/間違えた問題)用。
  // 3つとも同時に画面へ出るため、上のlist/listStatusを共用すると互いの結果を
  // 上書きしてしまう。セクションごとに独立したスロットを持つ。
  myQuizzes: QuizListItem[];
  myQuizzesStatus: AsyncStatus;
  myQuizzesError: string | null;
  myQuizzesFetchedAt: number | null;
  myQuizzesLastKey: string | null;
  fetchMyQuizzes: (limit?: number, options?: FetchOptions) => Promise<void>;

  favoriteQuizzes: QuizListItem[];
  favoriteQuizzesStatus: AsyncStatus;
  favoriteQuizzesError: string | null;
  favoriteQuizzesFetchedAt: number | null;
  favoriteQuizzesLastKey: string | null;
  fetchFavoriteQuizzes: (limit?: number, options?: FetchOptions) => Promise<void>;

  missedQuizzes: QuizListItem[];
  missedQuizzesStatus: AsyncStatus;
  missedQuizzesError: string | null;
  missedQuizzesFetchedAt: number | null;
  missedQuizzesLastKey: string | null;
  fetchMissedQuizzes: (limit?: number, options?: FetchOptions) => Promise<void>;

  // マイページのカテゴリ分布グラフ用。「回答済み全件」を返すAPIが無いため、
  // corrected:true/falseの2回のfetchを結合して近似する(limitを超える回答履歴が
  // ある場合は不完全になる)。
  answeredQuizzes: QuizListItem[];
  answeredQuizzesStatus: AsyncStatus;
  answeredQuizzesError: string | null;
  answeredQuizzesFetchedAt: number | null;
  answeredQuizzesLastKey: string | null;
  fetchAnsweredQuizzes: (limit?: number, options?: FetchOptions) => Promise<void>;

  // サイドバーの「新着クイズ」用。サイドバーは/quizページ(独自にlist/fetchListを使う)にも
  // 同時に表示されるため、上のlist/listStatusを共用すると互いの結果を上書きしてしまう。
  // my-pageの3セクションと同じ理由で専用スロットを持つ。
  latestQuizzes: QuizListItem[];
  latestQuizzesStatus: AsyncStatus;
  latestQuizzesError: string | null;
  latestQuizzesFetchedAt: number | null;
  latestQuizzesLastKey: string | null;
  fetchLatestQuizzes: (limit?: number, options?: FetchOptions) => Promise<void>;

  // クイズ回答(お気に入り登録・正誤記録)成功時に、影響を受けるキャッシュを無効化する。
  invalidateAfterAnswer: () => void;
};

export const useQuizStore = create<QuizStore>((set, get) => ({
  list: [],
  listTotal: 0,
  listPage: 1,
  listLimit: 0,
  listStatus: "idle",
  listError: null,
  listFetchedAt: null,
  listLastKey: null,
  fetchList: async (params, options) => {
    const key = JSON.stringify(params ?? {});
    const state = get();
    if (state.listStatus === "loading") return;
    if (!options?.force && state.listStatus === "success" && state.listLastKey === key && isCacheFresh(state.listFetchedAt)) return;
    set({ listStatus: "loading", listError: null });
    try {
      const res = await fetchQuizzes(params);
      set({
        list: res.items,
        listTotal: res.total,
        listPage: res.page,
        listLimit: res.limit,
        listStatus: "success",
        listFetchedAt: Date.now(),
        listLastKey: key,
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
      // 新規クイズが一覧系に反映されるよう、関連スロットのキャッシュ鮮度を無効化する
      // (即座には再フェッチしない。次にそれぞれの一覧を表示する時に確実に最新化される)
      set({
        generated,
        generateStatus: "success",
        listFetchedAt: null,
        myQuizzesFetchedAt: null,
        latestQuizzesFetchedAt: null,
      });
      return true;
    } catch (e) {
      set({ generateStatus: "error", generateError: e instanceof Error ? e.message : "生成に失敗しました" });
      return false;
    }
  },
  resetGenerate: () => set({ generated: null, generateStatus: "idle", generateError: null }),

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
      // 編集内容(タイトル/カテゴリ等)が一覧系にも反映されるよう、キャッシュ鮮度を無効化する
      // (即座には再フェッチしない。次にそれぞれの一覧を表示する時に確実に最新化される)
      set({
        listFetchedAt: null,
        myQuizzesFetchedAt: null,
        favoriteQuizzesFetchedAt: null,
        missedQuizzesFetchedAt: null,
        latestQuizzesFetchedAt: null,
        answeredQuizzesFetchedAt: null,
      });
      return true;
    } catch (e) {
      set({ updateStatus: "error", updateError: e instanceof Error ? e.message : "更新に失敗しました" });
      return false;
    }
  },

  myQuizzes: [],
  myQuizzesStatus: "idle",
  myQuizzesError: null,
  myQuizzesFetchedAt: null,
  myQuizzesLastKey: null,
  fetchMyQuizzes: async (limit, options) => {
    const key = String(limit ?? "");
    const state = get();
    if (state.myQuizzesStatus === "loading") return;
    if (!options?.force && state.myQuizzesStatus === "success" && state.myQuizzesLastKey === key && isCacheFresh(state.myQuizzesFetchedAt)) return;
    set({ myQuizzesStatus: "loading", myQuizzesError: null });
    try {
      const res = await fetchQuizzes({ mine: true, limit });
      set({ myQuizzes: res.items, myQuizzesStatus: "success", myQuizzesFetchedAt: Date.now(), myQuizzesLastKey: key });
    } catch (e) {
      set({ myQuizzesStatus: "error", myQuizzesError: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },

  favoriteQuizzes: [],
  favoriteQuizzesStatus: "idle",
  favoriteQuizzesError: null,
  favoriteQuizzesFetchedAt: null,
  favoriteQuizzesLastKey: null,
  fetchFavoriteQuizzes: async (limit, options) => {
    const key = String(limit ?? "");
    const state = get();
    if (state.favoriteQuizzesStatus === "loading") return;
    if (!options?.force && state.favoriteQuizzesStatus === "success" && state.favoriteQuizzesLastKey === key && isCacheFresh(state.favoriteQuizzesFetchedAt)) return;
    set({ favoriteQuizzesStatus: "loading", favoriteQuizzesError: null });
    try {
      const res = await fetchQuizzes({ favorite: true, limit });
      set({
        favoriteQuizzes: res.items,
        favoriteQuizzesStatus: "success",
        favoriteQuizzesFetchedAt: Date.now(),
        favoriteQuizzesLastKey: key,
      });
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
  missedQuizzesFetchedAt: null,
  missedQuizzesLastKey: null,
  fetchMissedQuizzes: async (limit, options) => {
    const key = String(limit ?? "");
    const state = get();
    if (state.missedQuizzesStatus === "loading") return;
    if (!options?.force && state.missedQuizzesStatus === "success" && state.missedQuizzesLastKey === key && isCacheFresh(state.missedQuizzesFetchedAt)) return;
    set({ missedQuizzesStatus: "loading", missedQuizzesError: null });
    try {
      const res = await fetchQuizzes({ corrected: false, limit });
      set({
        missedQuizzes: res.items,
        missedQuizzesStatus: "success",
        missedQuizzesFetchedAt: Date.now(),
        missedQuizzesLastKey: key,
      });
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
  answeredQuizzesFetchedAt: null,
  answeredQuizzesLastKey: null,
  fetchAnsweredQuizzes: async (limit, options) => {
    const key = String(limit ?? "");
    const state = get();
    if (state.answeredQuizzesStatus === "loading") return;
    if (!options?.force && state.answeredQuizzesStatus === "success" && state.answeredQuizzesLastKey === key && isCacheFresh(state.answeredQuizzesFetchedAt)) return;
    set({ answeredQuizzesStatus: "loading", answeredQuizzesError: null });
    try {
      const [correctedRes, missedRes] = await Promise.all([
        fetchQuizzes({ corrected: true, limit }),
        fetchQuizzes({ corrected: false, limit }),
      ]);
      set({
        answeredQuizzes: [...correctedRes.items, ...missedRes.items],
        answeredQuizzesStatus: "success",
        answeredQuizzesFetchedAt: Date.now(),
        answeredQuizzesLastKey: key,
      });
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
  latestQuizzesFetchedAt: null,
  latestQuizzesLastKey: null,
  fetchLatestQuizzes: async (limit, options) => {
    const key = String(limit ?? "");
    const state = get();
    if (state.latestQuizzesStatus === "loading") return;
    if (!options?.force && state.latestQuizzesStatus === "success" && state.latestQuizzesLastKey === key && isCacheFresh(state.latestQuizzesFetchedAt)) return;
    set({ latestQuizzesStatus: "loading", latestQuizzesError: null });
    try {
      const res = await fetchQuizzes({ limit });
      set({
        latestQuizzes: res.items,
        latestQuizzesStatus: "success",
        latestQuizzesFetchedAt: Date.now(),
        latestQuizzesLastKey: key,
      });
    } catch (e) {
      set({
        latestQuizzesStatus: "error",
        latestQuizzesError: e instanceof Error ? e.message : "取得に失敗しました",
      });
    }
  },

  invalidateAfterAnswer: () =>
    set({
      favoriteQuizzesFetchedAt: null,
      missedQuizzesFetchedAt: null,
      answeredQuizzesFetchedAt: null,
    }),
}));
