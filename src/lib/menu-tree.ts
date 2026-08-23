export type MenuLeaf = { label: string; href: string };
export type MenuGroup = { label: string; children: MenuLeaf[] };

// アプリのナビゲーション項目。HierarchicalMenu(サイドメニュー)から参照される。
export const MENU_TREE: MenuGroup[] = [
    {
    label: "Quiz",
    children: [
      { label: "クイズをつくる", href: "/quiz/generate" },
      { label: "クイズをえらぶ", href: "/quiz" },
    ],
  },
    {
    label: "User",
    children: [
      { label: "ログイン", href: "/login" },
      { label: "ユーザー登録", href: "/register" },
    ],
  }
];
