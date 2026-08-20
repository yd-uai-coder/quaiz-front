"use client";

import Link from "next/link";
import { H3, YStack, Group, Separator } from "tamagui";
import { StyledButton } from "@/components/parts/styled/StyledButton";
import { QuizInformation } from "@/components/parts/information/QuizInformation";
import { ListCard } from "@/components/parts/card/ListCard";


// (two-columns)配下の全ページで共通表示される固定サイドバー。
// 中身は未定のためプレースホルダー。実際のコンテンツが決まり次第差し替える。
export function Sidebar() {
  const SAMPLE_CATEGORIES = ["1.カテゴリ1", "2.カテゴリ2", "3.カテゴリ3", "4.カテゴリ4"];

  return (
    <YStack
      gap="$6"
      backgroundColor="white"
      borderWidth={1}
      borderColor="$gray5"
      borderRadius="$5"
      paddingVertical="$4"
      paddingHorizontal="$2"
      $md={{ paddingHorizontal: "$6" }}
      >
      <Group alignItems="center">
        <Link href="">
          <StyledButton 
            marginTop="$4"
            width={320}
            theme="red"
            size="$7"
            >
            クイズをつくる
          </StyledButton>
        </Link>
      </Group>
      <Group>
        <H3 textAlign="center" color="$accent9">新着クイズ</H3>
        <QuizInformation
            title="タイトルが入ります"
            titleLink=""
            category="カテゴリ"
            categoryLink=""
            keywords={[
              {
                keyword: "アルゴリズム",
                keywordLink: "/keyword/algorithm",
              },
              {
                keyword: "データベースaaaa",
                keywordLink: "/keyword/database",
              },
              {
                keyword: "ネットワーク",
                keywordLink: "/keyword/network",
              },
            ]}
        />
        <QuizInformation
            title="タイトルが入ります"
            titleLink=""
            category="カテゴリ"
            categoryLink=""
            keywords={[
              {
                keyword: "アルゴリズム",
                keywordLink: "/keyword/algorithm",
              },
              {
                keyword: "データベースaaaa",
                keywordLink: "/keyword/database",
              },
              {
                keyword: "ネットワーク",
                keywordLink: "/keyword/network",
              },
            ]}
        />
        <QuizInformation
            title="タイトルが入ります"
            titleLink=""
            category="カテゴリ"
            categoryLink=""
            keywords={[
              {
                keyword: "アルゴリズム",
                keywordLink: "/keyword/algorithm",
              },
              {
                keyword: "データベースaaaa",
                keywordLink: "/keyword/database",
              },
              {
                keyword: "ネットワーク",
                keywordLink: "/keyword/network",
              },
            ]}
        />
      </Group>
      <ListCard 
        title="人気のカテゴリー"
        titleColor="$green9"
        borderColor="white"
        list={SAMPLE_CATEGORIES}
        columns={{ base: 2, md: 2 }}
        />
      <Separator
        borderColor="$gray8"
        borderWidth={1}
        />
      <ListCard
        title="人気のキーワード"
        titleColor="$blue9"
        borderColor="white"
        list={SAMPLE_CATEGORIES}
        columns={{ base: 2, md: 2 }}
        />   
    </YStack>
  );
}
