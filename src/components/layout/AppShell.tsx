"use client";

import type { ReactNode } from "react";
import { YStack } from "tamagui";
import { Header} from "./Header";
import { Menu } from "./Menu";
import { Footer } from "./Footer";
import { HEADER_HEIGHT, FOOTER_HEIGHT } from "./layout-constants";
import { APP_BACKGROUND_CSS } from "@/lib/theme-gradients";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <YStack minHeight="100vh" className="appBackground">
      <style>{APP_BACKGROUND_CSS}</style>
      <Header />
      <Menu />
      <YStack
        paddingTop={HEADER_HEIGHT + 16}
        paddingBottom={FOOTER_HEIGHT + 16}
        paddingHorizontal="$3"
        $md={{ paddingHorizontal: "$6" }}
      >
        {children}
      </YStack>
      <Footer />
    </YStack>
  );
}
