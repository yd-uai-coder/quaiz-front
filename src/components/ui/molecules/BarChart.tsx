"use client";

import { Text, XStack, YStack } from "tamagui";

// 各値の大きさに応じた高さのバーを並べて表示する棒グラフコンポーネント
export function BarChart({
  values,
  height = 80,
  labels,
}: {
  values: number[];
  height?: number;
  labels?: string[];
}) {
  const max = Math.max(...values, 1);

  return (
    <YStack gap="$1">
      <XStack gap="$2" alignItems="flex-end" height={height}>
        {/* 値ごとにバーを1本描画する */}
        {values.map((value, index) => (
          <YStack
            key={index}
            flex={1}
            height={Math.max(4, Math.round((value / max) * height))}
            backgroundColor="$color8"
            theme="blue"
            borderRadius="$2"
          />
        ))}
      </XStack>
      {/* ラベル配列があれば下部に表示する */}
      {labels ? (
        <XStack gap="$2">
          {/* ラベルを1つずつ描画する */}
          {labels.map((label, index) => (
            <Text key={index} flex={1} fontSize="$1" color="$color9" textAlign="center">
              {label}
            </Text>
          ))}
        </XStack>
      ) : null}
    </YStack>
  );
}
