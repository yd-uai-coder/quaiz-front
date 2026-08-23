"use client";

import type { ReactNode } from "react";
import { YStack } from "tamagui";

export type ColumnProps = {
  children: ReactNode;
  /** PC(`$md`)幅での兄弟カラムに対する伸び率。既定1(均等分割) */
  flexGrow?: number;
};

// 複数カラムレイアウトを構成する単一カラム分のブロック
export function Column({ children, flexGrow = 1 }: ColumnProps) {
  return (
    <YStack gap="$3" width="100%" $md={{ flexGrow, width: 0 }}>
      {children}
    </YStack>
  );
}
