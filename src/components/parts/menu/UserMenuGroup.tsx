"use client";

import { useRouter } from "next/navigation";
import { Text } from "tamagui";
import { useAuthStore } from "@/lib/stores/auth-store";
import { useMenuStore } from "@/lib/stores/menu-store";
import { useHasMounted } from "@/lib/hooks/useHasMounted";
import { GuardedLink } from "@/components/parts/auth/GuardedLink";
import styles from "@/components/layout/Menu.module.css";

// ハンバーガーメニュー内「User」グループの中身。MENU_TREEのMenuLeaf({label, href})では
// 「ログアウト」のようなアクション項目(hrefへの遷移ではなくlogout()呼び出し)を表現
// できないため、MENU_TREEを経由せずこのグループだけ専用コンポーネントで描画する
// (HierarchicalMenu側でgroup.label === "User"の時だけこちらに切り替える)。
// accessToken/logoutはヘッダーのUserMenu.tsxと同じuseAuthStoreを参照するが、Zustandの
// ストアは複数コンポーネントからの同時購読を前提とした設計のため競合は起きない。
export function UserMenuGroup() {
  // accessTokenはlocalStorageからpersistされるため、SSR時点では常に未ログイン扱いになる。
  // マウント前にログイン中の見た目で描画するとハイドレーション不一致になるため、
  // マウント完了まではuseHasMountedで抑制する(UserMenu.tsxと同じ理由)。
  const mounted = useHasMounted();
  const accessToken = useAuthStore((s) => s.accessToken);
  const logout = useAuthStore((s) => s.logout);
  const close = useMenuStore((state) => state.close);
  const router = useRouter();

  if (!mounted) return null;

  if (!accessToken) {
    return (
      <>
        <Text fontSize="$4" color="$color11" onPress={close}>
          <GuardedLink href="/login" className={styles.navLink}>
            ログイン
          </GuardedLink>
        </Text>
        <Text fontSize="$4" color="$color11" onPress={close}>
          <GuardedLink href="/register" className={styles.navLink}>
            ユーザー登録
          </GuardedLink>
        </Text>
      </>
    );
  }

  return (
    <>
      <Text fontSize="$4" color="$color11" onPress={close}>
        <GuardedLink href="/my-page" className={styles.navLink}>
          マイページ
        </GuardedLink>
      </Text>
      <Text
        fontSize="$4"
        color="$red10"
        onPress={() => {
          logout();
          close();
          router.push("/");
        }}
      >
        ログアウト
      </Text>
    </>
  );
}
