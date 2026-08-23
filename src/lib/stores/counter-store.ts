import { create } from "zustand";

type CounterState = {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
};

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  // カウントを1増やす
  increment: () => set((state) => ({ count: state.count + 1 })),
  // カウントを1減らす
  decrement: () => set((state) => ({ count: state.count - 1 })),
  // カウントを0に戻す
  reset: () => set({ count: 0 }),
}));
