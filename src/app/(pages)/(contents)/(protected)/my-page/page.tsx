"use client";
// CSR判断: RequireAuth配下で、mine=true等の完全にパーソナライズされたユーザー固有データ
// (作成したクイズ・お気に入り・間違えた問題)のみを扱うため、ISR化の対象外。

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { H2, Text, YStack, XStack } from "tamagui";
import { StyledCard } from "@/components/ui/primitives/StyledCard";
import { QuizStatCard } from "@/features/quiz/components/QuizStatCard";
import { LayoutList } from "@/components/ui/layout-blocks/LayoutList";
import { DataPagination } from "@/components/ui/data/DataPagination";
import { Column } from "@/components/ui/primitives/Column";
import { QUIZ_LIST_ITEMS_CONFIG, type QuizRow } from "@/features/quiz/components/QuizListItemsConfig";
import { QuizRowMenu } from "@/features/quiz/components/QuizRowMenu";
import { useMyQuizzes } from "@/features/quiz/hooks/useMyQuizzes";
import { useFavoriteQuizzes } from "@/features/quiz/hooks/useFavoriteQuizzes";
import { useMissedQuizzes } from "@/features/quiz/hooks/useMissedQuizzes";
import { useFilterSortPagination } from "@/hooks/useFilterSortPagination";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";

const SECTION_LIMIT = 5;
// 「つくったクイズ」はクライアント側でページングするため、一覧ページ(/quiz)と
// 同じ発想でまとめて取得しておく(バックエンドがカテゴリ/難易度等の絞り込み
// クエリを持たないのと同様、mine=trueの全件用ページングクエリも持たないため)。
const MY_QUIZZES_FETCH_LIMIT = 100;
const MY_QUIZZES_PAGE_SIZE = 5;

// 絞り込み・並び替えを行わずそのまま返す(つくったクイズはページングのみ必要なため)
function identity<T>(data: T[]): T[] {
  return data;
}

export default function MyPage() {
  const router = useRouter();
  const myQuizzes = useMyQuizzes(MY_QUIZZES_FETCH_LIMIT);
  const favoriteQuizzes = useFavoriteQuizzes(SECTION_LIMIT);
  const missedQuizzes = useMissedQuizzes(SECTION_LIMIT);
  const fetchMyQuizzes = useQuizStore((s) => s.fetchMyQuizzes);
  const fetchFavoriteQuizzes = useQuizStore((s) => s.fetchFavoriteQuizzes);
  const fetchMissedQuizzes = useQuizStore((s) => s.fetchMissedQuizzes);

  const {
    items: myQuizzesPageItems,
    page: myQuizzesPage,
    pageCount: myQuizzesPageCount,
    totalCount: myQuizzesTotalCount,
    setPage: setMyQuizzesPage,
  } = useFilterSortPagination<QuizRow, undefined, undefined>(myQuizzes.quizzes, {
    filterValue: undefined,
    sortValue: undefined,
    applyFilter: identity,
    applySort: identity,
    pageSize: MY_QUIZZES_PAGE_SIZE,
  });

  // クイズ回答ダイアログ(Tamagui Dialog)からの遷移では、ダイアログのスクロールロック
  // 解除処理(RemoveScrollのアンマウント時クリーンアップ)がNext.jsのスクロールトップ処理
  // より後に走り、回答前のクイズページの位置まで巻き戻ってしまう。Reactのpassive effectは
  // 「アンマウント側のクリーンアップ→新規マウント側のセットアップ」の順で同一コミット内に
  // 流れるため、ここで明示的にトップへ戻せば必ず後勝ちになる(他経路では既にトップ表示の
  // ため無害)。
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // クイズ詳細ページへ遷移する
  function goToQuiz(row: QuizRow) {
    router.push(`/quiz/${row.id}`);
  }

  return (
    <YStack gap="$8" >
      <QuizStatCard />
      <StyledCard>
        <H2 textAlign="center" color="$blue9">つくったクイズ</H2>
        {/* 読み込み中/エラー/一覧を状態で切替 */}
        {myQuizzes.status === "loading" || myQuizzes.status === "idle" ? (
          <Text>読み込み中...</Text>
        ) : myQuizzes.status === "error" ? (
          <Text color="$red9">{myQuizzes.error}</Text>
        ) : (
          <>
            <LayoutList
              maxWidth={900}
              data={myQuizzesPageItems}
              itemConfig={QUIZ_LIST_ITEMS_CONFIG}
              getRowKey={(row) => row.id}
              onItemClick={goToQuiz}
              rowMenu={(row) => (
                <QuizRowMenu
                  row={row}
                  onDeleted={() => fetchMyQuizzes(MY_QUIZZES_FETCH_LIMIT, { force: true })}
                />
              )}
            />
            {myQuizzesPageCount > 1 && (
              <DataPagination
                page={myQuizzesPage}
                pageCount={myQuizzesPageCount}
                totalCount={myQuizzesTotalCount}
                onPageChange={setMyQuizzesPage}
              />
            )}
          </>
        )}
      </StyledCard>
      <XStack flexDirection="column" $md={{ flexDirection: "row" }} gap="$4">
        <Column flexGrow={1}>
          <StyledCard>
          <H2 textAlign="center" color="$green9">最近のお気に入り</H2>
          {/* 読み込み中/エラー/一覧を状態で切替 */}
          {favoriteQuizzes.status === "loading" || favoriteQuizzes.status === "idle" ? (
            <Text>読み込み中...</Text>
          ) : favoriteQuizzes.status === "error" ? (
            <Text color="$red9">{favoriteQuizzes.error}</Text>
          ) : (
            <LayoutList
              maxWidth={900}
              data={favoriteQuizzes.quizzes}
              itemConfig={QUIZ_LIST_ITEMS_CONFIG}
              getRowKey={(row) => row.id}
              onItemClick={goToQuiz}
              rowMenu={(row) => (
                <QuizRowMenu row={row} onDeleted={() => fetchFavoriteQuizzes(SECTION_LIMIT, { force: true })} />
              )}
            />
          )}
          <XStack justifyContent="flex-end" marginTop="$2">
            <Link href="/quiz?favoriteOnly=true">
              <Text color="$green9" textDecorationLine="underline">お気に入り一覧へ</Text>
            </Link>
          </XStack>
        </StyledCard>
        </Column>
        <Column flexGrow={1}>
          <StyledCard>
            <H2 textAlign="center" color="orange">間違えた問題</H2>
            {/* 読み込み中/エラー/一覧を状態で切替 */}
            {missedQuizzes.status === "loading" || missedQuizzes.status === "idle" ? (
              <Text>読み込み中...</Text>
            ) : missedQuizzes.status === "error" ? (
              <Text color="$red9">{missedQuizzes.error}</Text>
            ) : (
              <LayoutList
                maxWidth={900}
                data={missedQuizzes.quizzes}
                itemConfig={QUIZ_LIST_ITEMS_CONFIG}
                getRowKey={(row) => row.id}
                onItemClick={goToQuiz}
                rowMenu={(row) => (
                  <QuizRowMenu row={row} onDeleted={() => fetchMissedQuizzes(SECTION_LIMIT, { force: true })} />
                )}
              />
            )}
            <XStack justifyContent="flex-end" marginTop="$2">
              <Link href="/quiz?incorrectOnly=true">
                <Text color="orange" textDecorationLine="underline">間違えた問題一覧へ</Text>
              </Link>
            </XStack>
          </StyledCard>
        </Column>
      </XStack>
    </YStack>
  );
}
