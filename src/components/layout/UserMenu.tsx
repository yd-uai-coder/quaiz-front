"use client";

import { User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Menu, Text, YStack } from "tamagui";
import { useAuthStore } from "@/features/auth/stores/auth-store";
import { useUserProfile } from "@/features/auth/hooks/useUserProfile";
import { useHasMounted } from "@/hooks/useHasMounted";

// ログイン状態に応じてログインリンクかユーザーメニューを表示する
export function UserMenu() {
  const mounted = useHasMounted();
  const accessToken = useAuthStore((s) => s.accessToken);
  const logout = useAuthStore((s) => s.logout);
  const { profile } = useUserProfile();
  const router = useRouter();

  // マウント前はハイドレーション不一致を避けるため非表示
  if (!mounted) return null;

  // 未ログイン時はログインリンクを表示
  if (!accessToken) {
    return (
      <YStack marginVertical="$2">
        <Link href="/login">
          <Text textAlign="right">ログイン</Text>
        </Link>
      </YStack>
    );
  }

  const displayName = profile ? `${profile.display_name ?? profile.email}さん` : "...";

  return (
    <Menu>
      <Menu.Trigger asChild>
        <Button chromeless icon={<User size={18} />}>
          {displayName}
        </Button>
      </Menu.Trigger>
      <Menu.Portal zIndex={100_000}>
        <Menu.Content
          backgroundColor="$color2"
          borderWidth={1}
          borderColor="$borderColor"
          elevation="$4">
          <Menu.Item onSelect={() => router.push("/my-page")} key="my-page">
            <Menu.ItemTitle>マイページ</Menu.ItemTitle>
          </Menu.Item>
          <Menu.Separator />
          <Menu.Item
            onSelect={() => {
              logout();
              router.push("/");
            }}
            key="logout"
            destructive
          >
            <Menu.ItemTitle>ログアウト</Menu.ItemTitle>
          </Menu.Item>
        </Menu.Content>
      </Menu.Portal>
    </Menu>
  );
}
