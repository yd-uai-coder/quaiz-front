"use client";

import { Text, XStack, YStack } from "tamagui";
import { blue, blueDark, green, greenDark, orange, orangeDark } from "@tamagui/colors";
import { useThemeSetting } from "@tamagui/next-theme";
import { useHasMounted } from "@/lib/hooks/useHasMounted";

export type PieSlice = { label: string; value: number };

// SVGのstroke/backgroundColorはTamaguiの$tokenを解決できないため生の色文字列が必要
// (Tamaguiの`useTheme(name)`は現在のバージョンでは引数を受け付けず、指定テーマの値を
// 直接読む手段が無いため、defaultChildrenThemesが内部で使っているのと同じ@tamagui/colors
// の値を素のまま直接importして使う)。
const CHART_PALETTE_LIGHT = [green.green9, blue.blue9, orange.orange9, green.green6, blue.blue6];
const CHART_PALETTE_DARK = [
  greenDark.green9,
  blueDark.blue9,
  orangeDark.orange9,
  greenDark.green6,
  blueDark.blue6,
];

// 内訳データをSVGの円環グラフと凡例で表示するコンポーネント
export function PieChart({
  slices,
  size = 110,
}: {
  slices: PieSlice[];
  size?: number;
}) {
  const themeSetting = useThemeSetting();
  const mounted = useHasMounted();
  // マウント確定までlight配色にする
  const shades = mounted && themeSetting.resolvedTheme === "dark" ? CHART_PALETTE_DARK : CHART_PALETTE_LIGHT;

  // 全スライスの合計値を求める
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const radius = size / 2;
  const strokeWidth = size * 0.28;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = 2 * Math.PI * normalizedRadius;

  // 各スライスの開始位置を積み上げて求める
  const offsets = slices.reduce<number[]>((acc, slice, index) => {
    acc.push(index === 0 ? 0 : acc[index - 1] + slices[index - 1].value);
    return acc;
  }, []);

  return (
    <XStack gap="$4" alignItems="center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* スライスごとに円弧を1本描画する */}
        {slices.map((slice, index) => {
          const fraction = slice.value / total;
          const dash = fraction * circumference;
          const rotation = (offsets[index] / total) * 360 - 90;
          return (
            <circle
              key={slice.label}
              cx={radius}
              cy={radius}
              r={normalizedRadius}
              fill="none"
              stroke={shades[index % shades.length]}
              strokeWidth={strokeWidth}
              strokeDasharray={`${dash} ${circumference - dash}`}
              transform={`rotate(${rotation} ${radius} ${radius})`}
            />
          );
        })}
      </svg>
      <YStack gap="$2">
        {/* 凡例をスライスごとに描画する */}
        {slices.map((slice, index) => (
          <XStack key={slice.label} alignItems="center" gap="$2">
            <YStack
              width={8}
              height={8}
              borderRadius={4}
              backgroundColor={shades[index % shades.length]}
            />
            <Text fontSize="$2" color="$color11">
              {slice.label}
            </Text>
          </XStack>
        ))}
      </YStack>
    </XStack>
  );
}
