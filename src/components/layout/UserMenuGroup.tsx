"use client";

import { useRouter } from "next/navigation";
import { Text } from "tamagui";
import { useAuthStore } from "@/features/auth/stores/auth-store";
import { useMenuStore } from "@/components/layout/menu-store";
import { useHasMounted } from "@/hooks/useHasMounted";
import { GuardedLink } from "@/features/auth/components/GuardedLink";
import styles from "@/components/layout/Menu.module.css";

// ハンバーガーメニュー内のログイン状態別リンク・ログアウトを表示する
export function UserMenuGroup() {
  // accessTokenはlocalStorageからpersistされるため、SSR時点では常に未ログイン扱いになる。
  // マウント前にログイン中の見た目で描画するとハイドレーション不一致になるため、
  // マウント完了まではuseHasMountedで抑制する(UserMenu.tsxと同じ理由)。
  const mounted = useHasMounted();
  const accessToken = useAuthStore((s) => s.accessToken);
  const logout = useAuthStore((s) => s.logout);
  const close = useMenuStore((state) => state.close);
  const router = useRouter();

  // マウント前は描画しない
  if (!mounted) return null;

  // 未ログインならログイン/登録リンクを表示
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
