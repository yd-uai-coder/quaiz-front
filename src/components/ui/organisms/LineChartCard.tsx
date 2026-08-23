"use client";

import { Text, YStack } from "tamagui";
import { LineChart } from "@/components/ui/molecules/LineChart";

type LineChartCardProps = {
  label_name: string;
  label_value: string;
  chart_values: number[];
  labels?: string[];
};

// アクセントカラー背景の上にラベル・数値・折れ線グラフを表示するカード
export function LineChartCard({
  label_name,
  label_value,
  chart_values,
  labels,
}: LineChartCardProps) {
  return (
    <YStack
      gap="$2"
      padding="$4"
      borderRadius="$6"
      theme="accent"
      backgroundColor="$color9"
    >
      <Text
        fontSize="$2"
        fontWeight="700"
        color="white"
        opacity={0.85}
        letterSpacing={1}
      >
        {label_name}
      </Text>
      <Text fontSize="$9" fontWeight="800" color="white">
        {label_value}
      </Text>
      <Text fontSize="$2" color="white" opacity={0.75}>
        The past 6 months
      </Text>
      <YStack marginTop="$2">
        <LineChart values={chart_values} height={60} color="white" labels={labels} />
      </YStack>
    </YStack>
  );
}
