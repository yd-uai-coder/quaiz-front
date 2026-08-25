"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Text } from "tamagui";
import SelectGroupWithLabel from "@/components/ui/form/SelectGroupWithLabel";
import { LayoutList } from "@/components/ui/layout-blocks/LayoutList";
import {
  DataFilterMultiple,
  applyDataFilterMultiple,
  type DataFilterMultipleValue,
} from "@/components/ui/data/DataFilterMultiple";
import { DataPagination } from "@/components/ui/data/DataPagination";
import { useFilterSortPagination } from "@/hooks/useFilterSortPagination";
import { useQuizzes } from "@/features/quiz/hooks/useQuizzes";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";
import { QUIZ_LIST_ITEMS_CONFIG, type QuizRow } from "@/features/quiz/components/QuizListItemsConfig";
import { QUIZ_FILTER_FIELDS } from "@/app/(pages)/(contents)/quiz/quizFilterFields";
import { StyledCard } from "@/components/ui/primitives/StyledCard";
import { StyledHeader } from "@/components/ui/primitives/StyledHeader";
import { ButtonWithSheet } from "@/components/ui/layout-blocks/ButtonWithSheet";
import { QuizRowMenu } from "@/features/quiz/components/QuizRowMenu";
import type { QuizListItem } from "@/features/quiz/api/types";

type QuizSortValue = "newest" | "oldest";

const QUIZ_SORT_OPTIONS = [
  { value: "newest", label: "新しい順" },
  { value: "oldest", label: "古い順" },
];

// クイズ一覧を作成日時の新しい順/古い順に並び替える
function applyQuizSort(data: QuizRow[], value: QuizSortValue): QuizRow[] {
  const sorted = [...data].sort((a, b) => a.created_at.localeCompare(b.created_at));
  return value === "newest" ? sorted.reverse() : sorted;
}

// 絞り込みフィールドの条件でクイズ一覧を絞り込む
function applyQuizFilter(data: QuizRow[], value: DataFilterMultipleValue): QuizRow[] {
  return applyDataFilterMultiple(data, QUIZ_FILTER_FIELDS, value);
}

export type QuizListPageContentProps = {
  /** Server Componentが事前取得した初期データ(取得失敗時はnull)。 */
  initialQuizzes: QuizListItem[] | null;
};

// クイズ一覧の絞り込み・並び替え・ページングを管理する
export function QuizListPageContent({ initialQuizzes }: QuizListPageContentProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  // 初回マウント時点でURLにcategory/keywordクエリパラメータが付いている場合
  // (トップページ/サイドバーのカテゴリー・キーワードクリックからの遷移)に備え、
  // 遅延初期化でfilterValueへ反映しておく。マウント後のクエリパラメータ変化は
  // 下のsearchParamsString比較ロジックが処理する。
  const [filterValue, setFilterValue] = useState<DataFilterMultipleValue>(() => {
    const category = searchParams.get("category");
    const keyword = searchParams.get("keyword");
    const favoriteOnly = searchParams.get("favoriteOnly");
    const incorrectOnly = searchParams.get("incorrectOnly");
    return {
      ...(category ? { category } : {}),
      ...(keyword ? { keywords: [keyword] } : {}),
      ...(favoriteOnly === "true" ? { favoriteOnly: true } : {}),
      ...(incorrectOnly === "true" ? { incorrectOnly: true } : {}),
    };
  });
  const [sortValue, setSortValue] = useState<QuizSortValue>("newest");

  // GET /api/v1/quizzesはカテゴリ/難易度での絞り込みやソート用のクエリパラメータを
  // 持たないため、limit上限(100件)で一括取得し、絞り込み・ソート・ページングは
  // 全て以下のuseFilterSortPaginationでクライアント側で行う。
  const { quizzes, status: quizzesStatus, error: quizzesError } = useQuizzes({ limit: 100 });
  // クライアント側fetchが完了するまではサーバーが事前取得した初期データを使う。
  const displayedQuizzes = quizzesStatus === "success" ? quizzes : (initialQuizzes ?? quizzes);

  const { items, page, pageCount, totalCount, setPage, resetPage } = useFilterSortPagination<
    QuizRow,
    DataFilterMultipleValue,
    QuizSortValue
  >(displayedQuizzes, {
    filterValue,
    sortValue,
    applyFilter: applyQuizFilter,
    applySort: applyQuizSort,
    pageSize: 8,
  });

  // 上のfilterValue遅延初期化は初回マウント時にしか実行されないため、サイドバーが常時
  // 表示されている/quiz自身から別のキーワード/カテゴリーへ遷移した場合(同一コンポーネントが
  // 再マウントされずクエリパラメータだけ変わるケース)には反映されない。それを補うため、
  // マウント後のクエリパラメータ変化はここで検知して反映する。useEffectでのsetStateは
  // ESLintのreact-hooks/set-state-in-effectに引っかかる(カスケード再レンダーの原因になり
  // うる)ため、Reactが推奨する「レンダー中に前回値と比較して調整する」パターンを使う
  // (https://react.dev/reference/react/useState#storing-information-from-previous-renders)。
  // パラメータが無い場合は該当フィールドをfilterValueから削除する(DataFilterMultipleは
  // 未指定キーをfield.initialValueとして扱うため、削除=絞り込み無しに戻すことになる)。
  const searchParamsString = searchParams.toString();
  const [syncedSearchParamsString, setSyncedSearchParamsString] = useState(searchParamsString);
  // URLの検索パラメータ変化を絞り込み値に反映
  if (searchParamsString !== syncedSearchParamsString) {
    setSyncedSearchParamsString(searchParamsString);
    const category = searchParams.get("category");
    const keyword = searchParams.get("keyword");
    const favoriteOnly = searchParams.get("favoriteOnly");
    const incorrectOnly = searchParams.get("incorrectOnly");
    setFilterValue((prev) => {
      const next = { ...prev };
      if (category) next.category = category;
      else delete next.category;
      if (keyword) next.keywords = [keyword];
      else delete next.keywords;
      if (favoriteOnly === "true") next.favoriteOnly = true;
      else delete next.favoriteOnly;
      if (incorrectOnly === "true") next.incorrectOnly = true;
      else delete next.incorrectOnly;
      return next;
    });
    resetPage();
  }

  // 絞り込み値を更新しページを先頭に戻す
  function handleFilterChange(next: DataFilterMultipleValue) {
    setFilterValue(next);
    resetPage();
  }

  // 並び替え値を更新しページを先頭に戻す
  function handleSortChange(next: string) {
    setSortValue(next as QuizSortValue);
    resetPage();
  }

  return (
    <StyledCard padding="$2" $md={{ padding: "$6" }} gap="$6">
      <StyledHeader label="クイズをえらぶ" />
      <ButtonWithSheet buttonLabel="絞り込み" title="絞り込み">
        <DataFilterMultiple fields={QUIZ_FILTER_FIELDS} value={filterValue} onChange={handleFilterChange} />
      </ButtonWithSheet>
      <SelectGroupWithLabel
        label="並び替え"
        labelWidth={60}
        width={220}
        items={QUIZ_SORT_OPTIONS}
        value={sortValue}
        onValueChange={handleSortChange}
      />
      {/* 読み込み中/エラー/一覧を状態で切替 */}
      {displayedQuizzes.length === 0 && (quizzesStatus === "loading" || quizzesStatus === "idle") ? (
        <Text>読み込み中...</Text>
      ) : quizzesStatus === "error" && displayedQuizzes.length === 0 ? (
        <Text color="$red9">{quizzesError}</Text>
      ) : (
        <>
          <LayoutList
            data={items}
            itemConfig={QUIZ_LIST_ITEMS_CONFIG}
            getRowKey={(row) => row.id}
            onItemClick={(row) => router.push(`/quiz/${row.id}`)}
            rowMenu={(row) => (
              <QuizRowMenu
                row={row}
                onDeleted={() => useQuizStore.getState().fetchList({ limit: 100 }, { force: true })}
              />
            )}
          />
          {/* 2ページ以上ある場合のみページネーション表示 */}
          {pageCount > 1 && (
            <DataPagination page={page} pageCount={pageCount} totalCount={totalCount} onPageChange={setPage} />
          )}
        </>
      )}
    </StyledCard>
  );
}
