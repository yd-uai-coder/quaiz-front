"use client";

import { Image, XStack } from "tamagui";
import { MenuToggleButton } from "@/components/ui/primitives/MenuToggleButton";
import { ThemeToggleButton } from "@/components/ui/primitives/ThemeToggleButton";
import { HEADER_HEIGHT } from "./layout-constants";

// ページ上部に固定表示するロゴ・メニュー・テーマ切替を含むヘッダー
export function Header() {
  return (
    <XStack
      position="fixed"
      top={0}
      left={0}
      right={0}
      height={HEADER_HEIGHT}
      zIndex={300}
      flexDirection="row"
      alignItems="center"
      justifyContent="space-between"
      gap="$3"
      paddingHorizontal="$4"
      paddingVertical="$4"
      borderBottomWidth={1}
      borderColor="$borderColor"
      theme="green"
      backgroundImage="$headerFooterGradient"
    >
      <MenuToggleButton />
      <Image
        src="/logo.svg"
        alt="QUAIz"
        height={100}
        width={240}
        objectFit="cover"
        filter="drop-shadow(0px 0px 5px rgba(255,255,255,0.85))"
      />
      <XStack gap="$2" alignItems="center">
        <ThemeToggleButton />
      </XStack>
    </XStack>
  );
}
