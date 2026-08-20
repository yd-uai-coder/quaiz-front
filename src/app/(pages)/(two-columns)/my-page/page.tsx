"use client";

import Link from "next/link";
import { H2, YStack,XStack,Card } from "tamagui";
import { LayoutList } from "@/components/layout/list/LayoutList";
import { Column } from "@/components/parts/column/Column";
import { QUIZ_LIST_ITEMS_CONFIG, type QuizRow } from "@/components/parts/quiz/QuizListItemsConfig";



const NEW_QUIZZES: QuizRow[] = Array.from({ length: 5 }, (_, index) => ({
  id: String(index + 1),
  タイトル: "クイズのタイトルが入ります。",
  カテゴリ: "カテゴリ(仮)",
  キーワード1: "キーワード(仮)",
  キーワード2: "キーワード(仮)",
  キーワード3: "キーワード(仮)",
  お気に入り: false,
  間違えた問題: false,
  作成日: "2026-08-01",
}));

export default function MyPage() {
  return (
    <YStack gap="$8" >
      <Card
        backgroundColor="white"
        padding="$4"
        gap="$4"
      >
        <H2 textAlign="center" color="$blue9">つくったクイズ</H2>
        <LayoutList maxWidth={900} data={NEW_QUIZZES} itemConfig={QUIZ_LIST_ITEMS_CONFIG} />
      </Card>
      <XStack flexDirection="column" $md={{ flexDirection: "row" }} gap="$4">
        <Column flexGrow={1}>
          <Card
            backgroundColor="white"
            padding="$4"
            gap="$4"
          >
          <H2 textAlign="center" color="$green9">最近のお気に入り</H2>
          <LayoutList maxWidth={900} data={NEW_QUIZZES} itemConfig={QUIZ_LIST_ITEMS_CONFIG} />
        </Card>
        </Column>
        <Column flexGrow={1}>
          <Card
            backgroundColor="white"
            padding="$4"
            gap="$4"
          >
            <H2 textAlign="center" color="$accent9">間違えた問題</H2>
            <LayoutList maxWidth={900} data={NEW_QUIZZES} itemConfig={QUIZ_LIST_ITEMS_CONFIG} />
          </Card>
        </Column>
      </XStack>
    </YStack>
  );
}
