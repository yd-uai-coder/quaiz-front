export type MenuLeaf = { label: string; href: string };
export type MenuGroup = { label: string; children: MenuLeaf[] };

// (pages)/(sample)配下の実際のディレクトリ階層(data/form-parts/gallery/layout/others)を
// そのまま反映している。ラベルは各ページのBreadcrumb pageTitleに合わせており、
// pageTitleを持たないページ(token-input, layout/accordion)はここで表示用ラベルを
// 補っている(該当ページ自体は変更していない)。HierarchicalMenu(サイドメニュー)・
// トップページ(リンクカード)・404ページ(リンクカラム)の3箇所から参照される共有データ。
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
