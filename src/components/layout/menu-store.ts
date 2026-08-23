import { create } from "zustand";

type MenuState = {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
};

export const useMenuStore = create<MenuState>((set) => ({
  isOpen: false,
  // 開閉状態を反転する
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  // メニューを開く
  open: () => set({ isOpen: true }),
  // メニューを閉じる
  close: () => set({ isOpen: false }),
}));
