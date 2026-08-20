"use client";

import { Separator, Text, XStack, YStack } from "tamagui";
import type { LayoutListItemConfig } from "@/components/layout/list/LayoutList";

export type QuizRow = {
  id: string;
  タイトル: string;
  カテゴリ: string;
  キーワード1: string;
  キーワード2: string;
  キーワード3: string;
  お気に入り: boolean;
  間違えた問題: boolean;
  /** ISO日付文字列(例"2026-08-01")。新しい順/古い順ソートに使う */
  作成日: string;
};

const NEW_QUIZ_KEYWORDS = (row: QuizRow) => [row.キーワード1, row.キーワード2, row.キーワード3];

export type QuizListItemsConfigProps = {
  row: QuizRow;
  keywords: (row: QuizRow) => string[];
};

// カテゴリ・キーワードは1本の長い文字列ではなく個別のTextをflexWrapで並べ、
// モバイル幅でも省略されず複数行に折り返って一覧しやすくする。
// キーワード同士の間は(ListCard.tsxの複数ListCard間と同じ要領で)<Separator>で区切る。
export function QuizListItemsConfig({ row, keywords }: QuizListItemsConfigProps) {
  return (
    <YStack flexWrap="wrap" gap="$1" marginTop="$2">
      <XStack theme="neutral">
        <Text fontSize="$2">カテゴリ：</Text>
        <Text fontSize="$2">
          {row.カテゴリ}
        </Text>
      </XStack>
      <XStack alignItems="center" flexWrap="wrap" gap="$2">
        <Text fontSize="$2" color="$color10">キーワード：</Text>
        {keywords(row).map((keyword, index) => (
          <XStack key={index} alignItems="center" gap="$2">
            {index > 0 && <Separator vertical/>}
            <Text fontSize="$2" color="$color10">
              {keyword}
            </Text>
          </XStack>
        ))}
      </XStack>
    </YStack>
  );
}

// LayoutListのitemConfigに渡す設定一式。QuizRow形状のデータをLayoutListで表示する
// 呼び出し箇所ごとに、このファイル単位で差し替え可能。
export const QUIZ_LIST_ITEMS_CONFIG: LayoutListItemConfig<QuizRow> = {
  title: (row) => row.タイトル,
  subTitle: (row) => <QuizListItemsConfig row={row} keywords={NEW_QUIZ_KEYWORDS} />,
};
