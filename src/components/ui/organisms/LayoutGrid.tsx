"use client";

import type { CSSProperties, ReactNode } from "react";
import { Children, isValidElement } from "react";
import { YStack } from "tamagui";
import styles from "./LayoutGrid.module.css";

export type LayoutGridColumns = {
  /** モバイル(768px未満)での1行あたりのセル数 */
  base?: number;
  /** PC(768px以上、Tamaguiの$mdブレークポイントと同じ768px)での1行あたりのセル数 */
  md?: number;
};

export type LayoutGridProps = {
  children: ReactNode;
  /** 1行あたりのセル数。既定は{ base: 2, md: 4 } */
  columns?: LayoutGridColumns;
  /** 各セルの横縦比 width/height(既定1) */
  aspectRatio?: number;
};

// 列数・アスペクト比を指定できるレスポンシブなグリッドレイアウト
export function LayoutGrid({
  children,
  columns,
  aspectRatio = 1,
}: LayoutGridProps) {
  const mobileColumns = columns?.base ?? 2;
  const desktopColumns = columns?.md ?? 4;
  const cells = Children.toArray(children).filter(isValidElement);

  return (
    <YStack
      gap="$1"
      className={styles.grid}
      style={
        {
          "--layout-grid-mobile-columns": mobileColumns,
          "--layout-grid-desktop-columns": desktopColumns,
        } as CSSProperties
      }
    >
      {/* 各セルをアスペクト比固定のラッパーで包んで配置 */}
      {cells.map((cell, index) => (
        <YStack key={index} aspectRatio={aspectRatio} width="100%">
          {cell}
        </YStack>
      ))}
    </YStack>
  );
}
