"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { H1, H2, Paragraph, Text, YStack, XStack } from "tamagui";
import { Hero } from "@/components/ui/media/Hero";
import { StyledButton } from "@/components/ui/primitives/StyledButton";
import { LayoutList } from "@/components/ui/layout-blocks/LayoutList";
import { ListCard } from "@/components/ui/data/ListCard";
import { Column } from "@/components/ui/primitives/Column";
import { QUIZ_LIST_ITEMS_CONFIG } from "@/features/quiz/components/QuizListItemsConfig";
import { useQuizzes } from "@/features/quiz/hooks/useQuizzes";
import { useCategoryRanking } from "@/features/quiz/hooks/useCategoryRanking";
import { useKeywordRanking } from "@/features/quiz/hooks/useKeywordRanking";
import { GuardedLink } from "@/features/auth/components/GuardedLink";
import type { CategoryRanking, KeywordRanking, QuizListItem } from "@/features/quiz/api/types";

const HERO_IMAGE = "/favicon.svg";
const RANKING_LIMIT = 4;

export type HomePageContentProps = {
  /** Server Componentが事前取得した初期データ(取得失敗時はnull)。クライアント側fetchが
   * 完了するまでの間、これを使って即座に表示する。 */
  initialQuizzes: QuizListItem[] | null;
  initialCategoryRanking: CategoryRanking[] | null;
  initialKeywordRanking: KeywordRanking[] | null;
};

//Heroのコンテンツ
function IntroduceContents() {
  return (
    <YStack alignItems="center" width="100%" height="100%" justifyContent="center" padding="$4" gap="$4">
      <H2 theme="red" color="$color9">
        遊んでみる
      </H2>
      <YStack alignItems="center">
        <GuardedLink href="/quiz/generate">
          <StyledButton marginTop="$4" width={320} theme="blue">
            クイズをつくる
          </StyledButton>
        </GuardedLink>
        <GuardedLink href="/my-page">
          <StyledButton marginTop="$4" width={320}>
            マイページへ
          </StyledButton>
        </GuardedLink>
      </YStack>
      <XStack marginTop="$4" justifyContent="space-around" width={300}>
        <Link href="/login">
          <Text color="$neutral11" fontSize="$6" fontWeight="bold">
            ログイン
          </Text>
        </Link>
        <Link href="/register">
          <Text color="$neutral11" fontSize="$6" fontWeight="bold">
            ユーザー登録
          </Text>
        </Link>
      </XStack>
    </YStack>
  );
}

export function HomePageContent({
  initialQuizzes,
  initialCategoryRanking,
  initialKeywordRanking,
}: HomePageContentProps) {
  const { quizzes, status: quizzesStatus, error: quizzesError } = useQuizzes({ limit: 5 });
  const {
    categoryRanking,
    status: categoryRankingStatus,
    error: categoryRankingError,
  } = useCategoryRanking(RANKING_LIMIT);
  const {
    keywordRanking,
    status: keywordRankingStatus,
    error: keywordRankingError,
  } = useKeywordRanking(RANKING_LIMIT);
  const router = useRouter();

  // クライアント側fetchが完了するまではサーバーが事前取得した初期データを表示に使う
  // (完了したらクライアント側の結果に切り替わる。ログイン中ユーザーの個人化データ等も
  // その時点で反映される)。
  const displayedQuizzes = quizzesStatus === "success" ? quizzes : (initialQuizzes ?? quizzes);
  const displayedCategoryRanking =
    categoryRankingStatus === "success" ? categoryRanking : (initialCategoryRanking ?? categoryRanking);
  const displayedKeywordRanking =
    keywordRankingStatus === "success" ? keywordRanking : (initialKeywordRanking ?? keywordRanking);

  return (
    <YStack gap="$8" paddingVertical="$4">
      <Hero
        mode="imageRight"
        imageSrc={HERO_IMAGE}
        imageAlt="Next.js + Tamagui Templates"
        imageOverlay={IntroduceContents()}
        overlayColor="white"
        overlayOpacity={0.75}
      >
        <YStack gap="$3">
          <H1 theme="blue" color="$headerFooterGradient">
            『QUAIz』とは
          </H1>
          <Paragraph color="$color11">
            カテゴリやキーワードを指定するだけで簡単にAIがクイズを生成してくれます。
            <br />
            ※クイズ生成機能の利用にはユーザー登録が必要です。
          </Paragraph>
          <Paragraph color="$color11">
            生成したクイズはデータベースに保存され、自分以外のユーザーが生成したクイズにもチャレンジできます。
            <br />
            また、カテゴリやキーワードでクイズを検索して興味のある分野でのクイズをお楽しみいただけます。
          </Paragraph>
          <Paragraph color="$color11">
            登録ユーザー用の機能として、お気に入りの問題や間違えた問題のみを絞り込む機能が検索機能に加わります。
          </Paragraph>
        </YStack>
      </Hero>

      <YStack
        position="relative"
        width="100vw"
        padding="$4"
        marginLeft="calc(-50vw + 50%)"
        marginRight="calc(-50vw + 50%)"
        gap="$4"
      >
        <H2 textAlign="center" color="$orange11">
          新着クイズ
        </H2>

        {displayedQuizzes.length === 0 && (quizzesStatus === "loading" || quizzesStatus === "idle") ? (
          <Text>読み込み中...</Text>
        ) : quizzesStatus === "error" && displayedQuizzes.length === 0 ? (
          <Text color="$red9">{quizzesError}</Text>
        ) : (
          <LayoutList
            maxWidth={900}
            data={displayedQuizzes}
            itemConfig={QUIZ_LIST_ITEMS_CONFIG}
            getRowKey={(row) => row.id}
            onItemClick={(row) => router.push(`/quiz/${row.id}`)}
          />
        )}
      </YStack>
      <XStack flexDirection="column" $md={{ flexDirection: "row" }} gap="$4">
        <Column flexGrow={1}>
          {categoryRankingStatus === "error" && displayedCategoryRanking.length === 0 ? (
            <Text color="$red9">{categoryRankingError}</Text>
          ) : (
            <ListCard
              title="人気のカテゴリ"
              titleColor="$green9"
              list={displayedCategoryRanking.map((c) => ({ label: c.name, href: `/quiz?category=${c.id}` }))}
              columns={{ base: 2, md: 2 }}
            />
          )}
        </Column>
        <Column flexGrow={1}>
          {keywordRankingStatus === "error" && displayedKeywordRanking.length === 0 ? (
            <Text color="$red9">{keywordRankingError}</Text>
          ) : (
            <ListCard
              title="人気のキーワード"
              titleColor="$blue9"
              list={displayedKeywordRanking.map((k) => ({
                label: k.keyword,
                href: `/quiz?keyword=${encodeURIComponent(k.keyword)}`,
              }))}
              columns={{ base: 2, md: 2 }}
            />
          )}
        </Column>
      </XStack>
    </YStack>
  );
}
