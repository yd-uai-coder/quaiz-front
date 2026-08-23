"use client";

import type { ReactNode } from "react";
import { XStack } from "tamagui";
import { Column } from "@/components/ui/primitives/Column";
import { Sidebar } from "@/components/quiz/layout/Sidebar";

// 本文とサイドバーを並べる2カラムレイアウト
export default function TwoColumnsLayout({ children }: { children: ReactNode }) {
  return (
    <XStack flexDirection="column" $md={{ flexDirection: "row" }} gap="$4">
      <Column flexGrow={2}>{children}</Column>
      <Column flexGrow={1}>
        <Sidebar />
      </Column>
    </XStack>
  );
}
