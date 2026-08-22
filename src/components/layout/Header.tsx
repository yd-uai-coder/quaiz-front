"use client";

import { H3, XStack } from "tamagui";
import { MenuToggleButton } from "./MenuToggleButton";
import { ThemeToggleButton } from "./ThemeToggleButton";
import { HEADER_HEIGHT } from "./layout-constants";
import { BLUE_GREEN_GRADIENT_CSS } from "@/lib/theme-gradients";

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
      className="appHeaderGradient"
    >
      <style>{BLUE_GREEN_GRADIENT_CSS}</style>
      <MenuToggleButton />
      <H3
        flexShrink={1}
        minWidth={0}
        fontSize="$10"
        color="green"
      >
        QUAIz
      </H3>
      <XStack gap="$2" alignItems="center">
        <ThemeToggleButton />
      </XStack>
    </XStack>
  );
}
