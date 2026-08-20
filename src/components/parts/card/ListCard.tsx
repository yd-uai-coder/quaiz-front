"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { H3, Text, YStack } from "tamagui";
import styles from "./ListCard.module.css";

// 文字列単体ならリンク無し、{ label, href }ならリンク付き。同じ配列内に両方を混在でき、
// リンクを付けるかどうかは呼び出し側が要素ごとに決められる。
export type ListCardItem = string | { label: string; href: string };

export type ListCardColumns = {
  /** モバイル(768px未満)での列数。既定1 */
  base?: number;
  /** PC(768px以上、Tamaguiの$mdと同じ768px)での列数。既定2 */
  md?: number;
};

export type ListCardProps = {
  title?: string;
  /** タイトルの色(Tamaguiのcolorトークン、または生のCSSカラー文字列)。既定は未指定(Tamagui既定色) */
  titleColor?: string;
  backgroundColor?:string;
  borderColor?:string;
  list: ListCardItem[];
  columns?: ListCardColumns;
};

function resolveItem(item: ListCardItem): { label: string; href?: string } {
  return typeof item === "string" ? { label: item } : item;
}

export function ListCard({ title, titleColor, list, columns,backgroundColor,borderColor="$gray4"}: ListCardProps) {
  const mobileColumns = columns?.base ?? 1;
  const desktopColumns = columns?.md ?? 2;

  return (
    <YStack borderWidth={2} borderColor={borderColor} borderRadius="$5" overflow="hidden" backgroundColor={backgroundColor}>
      {title ? (
        <H3 paddingTop="$4" paddingLeft="$6" color={titleColor}>
          {title}
        </H3>
      ) : null}
      <YStack padding="$5">
        <YStack
          className={styles.grid}
          style={
            {
              "--list-card-mobile-columns": mobileColumns,
              "--list-card-desktop-columns": desktopColumns,
            } as CSSProperties
          }
        >
          {list.map((item, index) => {
            const { label, href } = resolveItem(item);
            return href ? (
              <Link key={index} href={href}>
                <Text>{label}</Text>
              </Link>
            ) : (
              <Text key={index}>{label}</Text>
            );
          })}
        </YStack>
      </YStack>
    </YStack>
  );
}
