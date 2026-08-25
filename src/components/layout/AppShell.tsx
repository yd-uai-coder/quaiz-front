"use client";

import type { ReactNode } from "react";
import { YStack } from "tamagui";
import { Header} from "./Header";
import { Menu } from "./Menu";
import { Footer } from "./Footer";
import { HEADER_HEIGHT, FOOTER_HEIGHT } from "./layout-constants";
import { UserMenu } from "./UserMenu";


// ヘッダー・メニュー・フッターを含むアプリ全体の共通レイアウト枠
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <YStack minHeight="100vh" backgroundColor="$background">
      <Header />
      <Menu />
      <YStack
        paddingTop={HEADER_HEIGHT
        }
        paddingBottom={FOOTER_HEIGHT + 16}
        paddingHorizontal="$2"
        $md={
          { paddingHorizontal: "$6"}
        }
      >
        <YStack alignItems="flex-end">
            <UserMenu/>
        </YStack>
        {children}
      </YStack>
      <Footer />
    </YStack>
  );
}
