"use client";

import Link from "next/link";
import { H1, H2,  Paragraph, Text, YStack,XStack } from "tamagui";
import { Hero } from "@/components/parts/hero/Hero";
import { StyledButton } from "@/components/parts/styled/StyledButton";
import { LayoutList } from "@/components/layout/list/LayoutList";
import { ListCard } from "@/components/parts/card/ListCard";
import { Column } from "@/components/parts/column/Column";
import { QUIZ_LIST_ITEMS_CONFIG, type QuizRow } from "@/components/parts/quiz/QuizListItemsConfig";


const HERO_IMAGE = "https://dummyimage.com/1200x800/b3e687/ffffff&text=Next.js_Tamagui";

const SAMPLE_CATEGORIES = ["1.カテゴリ1", "2.カテゴリ2", "3.カテゴリ3", "4.カテゴリ4"];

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

//Heroのコンテンツ
function IntroduceContents() {
  return(
      <YStack
        alignItems="center"
        width="100%"
        height="100%"
        justifyContent="center"
        padding="$4"
        gap="$4">
        <H2 theme="red" color="$color9">
          遊んでみる
        </H2>
        <YStack alignItems="center">
          <Link href="">
            <StyledButton 
              marginTop="$4"
              width={320}
              theme="blue"
              >
              クイズをつくる
            </StyledButton>
          </Link>
          <Link href="">
            <StyledButton 
              marginTop="$4"
              width={320}>
              マイページへ
            </StyledButton>
          </Link>
        </YStack>
          <XStack justifyContent="space-around" width={300}>
            <Link href="">
              <Text>ログイン</Text>
            </Link>
            <Link href="">
              <Text>ユーザー登録</Text>
            </Link>
          </XStack>
      </YStack>
  );
}

export default function Home() {
  return (
    <YStack gap="$8" paddingVertical="$4">
      <Hero 
        mode="imageRight" imageSrc={HERO_IMAGE} 
        imageAlt="Next.js + Tamagui Templates"
        imageOverlay={IntroduceContents()}
        overlayColor="white"
        overlayOpacity={0.5}
        >
        <YStack gap="$3">
          <H1 theme="blue" color="$color9">『QUAIz』とは</H1>
          <Paragraph color="$color11">
            カテゴリやキーワードを指定するだけで簡単にAIがクイズを生成してくれます。<br />
            ※クイズ生成機能の利用にはユーザー登録が必要です。
          </Paragraph>
          <Paragraph color="$color11">
            生成したクイズはデータベースに保存され、自分以外のユーザーが生成したクイズにもチャレンジできます。<br />
            また、カテゴリやキーワードでクイズを検索して興味のある分野でのクイズをお楽しみいただけます。
          </Paragraph>
          <Paragraph color="$color11">
            登録ユーザー用の機能として、お気に入りの問題や間違えた問題のみを絞り込む機能が検索機能に加わります。
          </Paragraph>
        </YStack>
      </Hero>

      <YStack
        backgroundColor="white"
        position="relative"
        width="100vw"
        padding="$4"
        marginLeft="calc(-50vw + 50%)"
        marginRight="calc(-50vw + 50%)"
        gap="$4"
      >
        <H2 textAlign="center" color="orange">新着クイズ</H2>
        <LayoutList maxWidth={900} data={NEW_QUIZZES} itemConfig={QUIZ_LIST_ITEMS_CONFIG} />
      </YStack>
      <XStack flexDirection="column" $md={{ flexDirection: "row" }} gap="$4">
        <Column flexGrow={1}>
          <ListCard 
            title="人気のカテゴリ"
            titleColor="$green9"
            backgroundColor="white"
            list={SAMPLE_CATEGORIES}
            columns={{ base: 2, md: 2 }}
            />
        </Column>
        <Column flexGrow={1}>
          <ListCard
            title="人気のキーワード"
            titleColor="$blue9"
            backgroundColor="white"
            list={SAMPLE_CATEGORIES}
            columns={{ base: 2, md: 2 }}
            />
        </Column>
      </XStack>
    </YStack>
  );
}
