"use client";

import type { ReactNode } from "react";
import { Separator, Text } from "tamagui";
import { StyledCard } from "@/components/ui/primitives/StyledCard";

// ラベル・数値・補足文と任意のグラフを表示する統計カード
export function StatCard({
  label,
  value,
  subtitle,
  children,
}: {
  label: string;
  value: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <StyledCard
      gap="$2"
      padding="$4"
      borderRadius="$6"
      borderWidth={1}
      borderColor="$borderColor"
    >
      <Text fontSize="$2" fontWeight="700" color="$color11" letterSpacing={1}>
        {label.toUpperCase()}
      </Text>
      <Text fontSize="$9" fontWeight="800">
        {value}
      </Text>
      <Text fontSize="$2" color="$color9">
        {subtitle}
      </Text>
      {/* 子要素があれば区切り線付きで表示 */}
      {children ? (
        <>
          <Separator marginVertical="$2" />
          {children}
        </>
      ) : null}
    </StyledCard>
  );
}
