"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { XStack, YStack, Text } from "tamagui";
import { useMenuStore } from "@/components/layout/menu-store";
import { MenuToggleButton } from "@/components/ui/primitives/MenuToggleButton";
import styles from "./Menu.module.css";
import { HierarchicalMenu } from "@/components/layout/HierarchicalMenu"


// 開閉可能なサイドメニュー(階層メニューとHOMEリンクを表示)
export function Menu() {
  const isOpen = useMenuStore((state) => state.isOpen);
  const open = useMenuStore((state) => state.open);
  const close = useMenuStore((state) => state.close);
  const [instant, setInstant] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const id = requestAnimationFrame(() => setInstant(false));
    return () => cancelAnimationFrame(id);
  }, [open]);

  // ページ遷移時にメニューを閉じる。HierarchicalMenu内のリンクには個別にonPress={close}が
  // 付いているが、上のHOMEリンクや、メニュー外のリンクをクリックした場合はカバーされない
  // ため、pathnameの変化を監視して一元的に閉じる(Menuはページ間で再マウントされない
  // AppShell直下の常駐コンポーネントのため、この監視が機能する)。
  useEffect(() => {
    close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <YStack
      className={styles.menu}
      data-open={isOpen}
      data-instant={instant}
      data-testid="menu"
      backgroundColor="$background"
      borderRightWidth={1}
      borderColor="$borderColor"
      padding="$5"
      gap="$4"
    >
      <XStack justifyContent="flex-end">
        <MenuToggleButton />
      </XStack>
      <Text>
        <Link href="/">
          HOME
        </Link>
      </Text>
      <HierarchicalMenu/>
    </YStack>
  );
}
