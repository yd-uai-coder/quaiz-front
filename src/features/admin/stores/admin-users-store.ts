import { create } from "zustand";
import { fetchUsers } from "@/features/admin/api/users";
import type { AsyncStatus } from "@/lib/api/types";
import type { UserRead } from "@/features/auth/api/types";

type AdminUsersStore = {
  users: UserRead[];
  status: AsyncStatus;
  error: string | null;
  fetchList: () => Promise<void>;
  /** 保存成功後、サーバーへ再問い合わせせずローカルの一覧だけを更新する(他行の状態を崩さないため) */
  patchUser: (userId: string, patch: Partial<UserRead>) => void;
};

// admin/usersページ専用のユーザー一覧state(ADMIN限定APIのため他画面とは共用しない)
export const useAdminUsersStore = create<AdminUsersStore>((set, get) => ({
  users: [],
  status: "idle",
  error: null,
  fetchList: async () => {
    if (get().status === "loading") return;
    set({ status: "loading", error: null });
    try {
      const users = await fetchUsers();
      set({ users, status: "success" });
    } catch (e) {
      set({ status: "error", error: e instanceof Error ? e.message : "取得に失敗しました" });
    }
  },
  patchUser: (userId, patch) => {
    set({ users: get().users.map((u) => (u.id === userId ? { ...u, ...patch } : u)) });
  },
}));
