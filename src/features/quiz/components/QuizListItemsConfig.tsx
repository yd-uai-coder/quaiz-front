"use client";

import { Separator, Text, XStack, YStack } from "tamagui";
import type { LayoutListItemConfig } from "@/components/ui/layout-blocks/LayoutList";
import type { QuizListItem } from "@/features/quiz/api/types";

export type QuizRow = QuizListItem;

// クイズ行のカテゴリ・むずかしさ・キーワードを一覧表示する
export function QuizListItemsConfig({ row }: { row: QuizRow }) {
  return (
    <YStack flexWrap="wrap" gap="$1" marginTop="$2">
      <XStack theme="gray">
        <Text fontSize="$2">カテゴリー：</Text>
        <Text fontSize="$2">{row.category.name}</Text>
      </XStack>
      <XStack theme="gray">
        <Text fontSize="$2">むずかしさ：</Text>
        <Text fontSize="$2">{row.difficulty_level.name}</Text>
      </XStack>
      <XStack alignItems="center" flexWrap="wrap" gap="$2">
        <Text fontSize="$2" theme="gray">キーワード：</Text>
        {/* キーワード無しならハイフンを表示 */}
        {row.keywords.length === 0 ? (
          <Text fontSize="$2" theme="gray">-</Text>
        ) : (
          // キーワードを区切り付きで一覧表示する
          row.keywords.map((keyword, index) => (
            <XStack key={keyword.id} alignItems="center" gap="$2">
              {/* 先頭以外は区切り線を表示 */}
              {index > 0 && <Separator vertical />}
              <Text fontSize="$2" theme="gray">
                {keyword.keyword}
              </Text>
            </XStack>
          ))
        )}
      </XStack>
    </YStack>
  );
}

// LayoutListにクイズ行の表示方法を渡す設定
export const QUIZ_LIST_ITEMS_CONFIG: LayoutListItemConfig<QuizRow> = {
  title: (row) => row.title,
  subTitle: (row) => <QuizListItemsConfig row={row} />,
};
