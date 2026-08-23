"use client";

import { Text, XStack, YStack } from "tamagui";

// 値の推移を折れ線で描画し、任意でラベルも表示する折れ線グラフ
export function LineChart({
  values,
  width = 240,
  height = 60,
  color = "currentColor",
  labels,
}: {
  values: number[];
  width?: number;
  height?: number;
  color?: string;
  labels?: string[];
}) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const stepX = width / (values.length - 1);

  // 各値をSVG座標に変換する
  const points = values
    .map((value, index) => {
      const x = index * stepX;
      const y = height - ((value - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <YStack gap="$1">
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ display: "block", width: "100%", height }}
        preserveAspectRatio="none"
      >
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {/* ラベル配列があれば下部に表示する */}
      {labels ? (
        <XStack gap="$2">
          {/* ラベルを1つずつ描画する */}
          {labels.map((label, index) => (
            <Text key={index} flex={1} fontSize="$1" color={color} opacity={0.75} textAlign="center">
              {label}
            </Text>
          ))}
        </XStack>
      ) : null}
    </YStack>
  );
}
