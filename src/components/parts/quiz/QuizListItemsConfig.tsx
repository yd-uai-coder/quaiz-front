"use client";

import { Separator, Text, XStack, YStack } from "tamagui";
import type { LayoutListItemConfig } from "@/components/layout/list/LayoutList";
import type { QuizListItem } from "@/lib/api/types";

export type QuizRow = QuizListItem;

// カテゴリ・むずかしさ・キーワードは1本の長い文字列ではなく個別のTextをflexWrapで並べ、
// モバイル幅でも省略されず複数行に折り返って一覧しやすくする。
// キーワード同士の間は(ListCard.tsxの複数ListCard間と同じ要領で)<Separator>で区切る。
export function QuizListItemsConfig({ row }: { row: QuizRow }) {
  return (
    <YStack flexWrap="wrap" gap="$1" marginTop="$2">
      <XStack theme="neutral">
        <Text fontSize="$2">カテゴリ：</Text>
        <Text fontSize="$2">{row.category.name}</Text>
      </XStack>
      <XStack theme="neutral">
        <Text fontSize="$2">むずかしさ：</Text>
        <Text fontSize="$2">{row.difficulty_level.name}</Text>
      </XStack>
      <XStack alignItems="center" flexWrap="wrap" gap="$2">
        <Text fontSize="$2" color="$color10">キーワード：</Text>
        {row.keywords.length === 0 ? (
          <Text fontSize="$2" color="$color10">-</Text>
        ) : (
          row.keywords.map((keyword, index) => (
            <XStack key={keyword.id} alignItems="center" gap="$2">
              {index > 0 && <Separator vertical />}
              <Text fontSize="$2" color="$color10">
                {keyword.keyword}
              </Text>
            </XStack>
          ))
        )}
      </XStack>
    </YStack>
  );
}

// LayoutListのitemConfigに渡す設定一式。QuizRow形状のデータをLayoutListで表示する
// 呼び出し箇所ごとに、このファイル単位で差し替え可能。
export const QUIZ_LIST_ITEMS_CONFIG: LayoutListItemConfig<QuizRow> = {
  title: (row) => row.title,
  subTitle: (row) => <QuizListItemsConfig row={row} />,
};
