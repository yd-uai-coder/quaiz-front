import { create } from 'zustand';
import type { StoreApi, UseBoundStore } from "zustand";

export type TimerStoreInstance = UseBoundStore<StoreApi<TimerStore>>;

export type TimerStore = {
  startSeconds: number;
  remainingSeconds: number;
  isRunning: boolean;

  start: () => void;
  pause: () => void;
  reset: () => void;
  tick: () => void;
  setStartSeconds: (value: number) => void;
};

export const createTimerStore = () =>
  create<TimerStore>((set) => ({
  // タイマー初期値
  startSeconds: 0,
  remainingSeconds: 0,
  isRunning: false,

  // 開始秒数と残り秒数を設定する
  setStartSeconds: (value) =>
    set({
      startSeconds: value,
      remainingSeconds: value,
    }),

  // タイマーを開始する
  start: () =>
    set({
      isRunning: true,
    }),

  // タイマーを一時停止する
  pause: () =>
    set({
      isRunning: false,
    }),

  // 残り時間を開始秒数に戻し停止する
  reset: () =>
    set((state) => ({
      remainingSeconds: state.startSeconds,
      isRunning: false,
    })),

  // 残り秒数を1減らす
  tick: () =>
    set((state) => {
      // 停止中または残り0なら何もしない
      if (!state.isRunning || state.remainingSeconds <= 0) {
        return state;
      }

      const remainingSeconds = state.remainingSeconds - 1;
      return {
        remainingSeconds,
        isRunning: remainingSeconds > 0,
      };
    }),
}));