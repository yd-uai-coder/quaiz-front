"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, Text } from "tamagui";
import SelectGroupWithLabel from "@/components/parts/form/SelectGroupWithLabel";
import { LayoutList } from "@/components/layout/list/LayoutList";
import {
  DataFilterMultiple,
  applyDataFilterMultiple,
  type DataFilterMultipleValue,
} from "@/components/parts/data/DataFilterMultiple";
import { DataPagination } from "@/components/parts/data/DataPagination";
import { useFilterSortPagination } from "@/lib/hooks/useFilterSortPagination";
import { useQuizzes } from "@/lib/hooks/useQuizzes";
import { useQuizStore } from "@/lib/stores/quiz-store";
import { QUIZ_LIST_ITEMS_CONFIG, type QuizRow } from "@/components/parts/quiz/QuizListItemsConfig";
import { QUIZ_FILTER_FIELDS } from "./quizFilterFields";
import { StyledHeader } from "@/components/parts/styled/StyledHeader";
import { ButtonWithSheet } from "@/components/parts/sheet/ButtonWithSheet";
import { QuizRowMenu } from "@/components/parts/quiz/QuizRowMenu";

type QuizSortValue = "newest" | "oldest";

const QUIZ_SORT_OPTIONS = [
  { value: "newest", label: "新しい順" },
  { value: "oldest", label: "古い順" },
];

function applyQuizSort(data: QuizRow[], value: QuizSortValue): QuizRow[] {
  const sorted = [...data].sort((a, b) => a.created_at.localeCompare(b.created_at));
  return value === "newest" ? sorted.reverse() : sorted;
}

// QUIZ_FILTER_FIELDSはモジュールスコープの定数なのでこの関数自体の参照も安定する
// (useFilterSortPaginationのuseMemoの依存配列に渡すため、レンダーのたびに新しい
// 関数を作らないようにしている)。
function applyQuizFilter(data: QuizRow[], value: DataFilterMultipleValue): QuizRow[] {
  return applyDataFilterMultiple(data, QUIZ_FILTER_FIELDS, value);
}

function QuizListPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filterValue, setFilterValue] = useState<DataFilterMultipleValue>({});
  const [sortValue, setSortValue] = useState<QuizSortValue>("newest");

  // GET /api/v1/quizzesはカテゴリ/難易度での絞り込みやソート用のクエリパラメータを
  // 持たないため、limit上限(100件)で一括取得し、絞り込み・ソート・ページングは
  // 全て以下のuseFilterSortPaginationでクライアント側で行う。
  const { quizzes, status: quizzesStatus, error: quizzesError } = useQuizzes({ limit: 100 });

  const { items, page, pageCount, totalCount, setPage, resetPage } = useFilterSortPagination<
    QuizRow,
    DataFilterMultipleValue,
    QuizSortValue
  >(quizzes, {
    filterValue,
    sortValue,
    applyFilter: applyQuizFilter,
    applySort: applyQuizSort,
    pageSize: 8,
  });

  // トップページ/サイドバーのカテゴリー・キーワードクリックからの遷移時、URLの
  // category/keywordクエリパラメータを絞り込み値として反映する。バックエンドへは
  // 絞り込み無しで全件取得したまま(上のuseQuizzes)で、あくまでクライアント側の
  // useFilterSortPaginationへ渡す値として使うだけ。
  // useStateの遅延初期化は初回マウント時にしか実行されないため、サイドバーが常時
  // 表示されている/quiz自身から別のキーワード/カテゴリーへ遷移した場合(同一ルート・
  // 検索パラメータのみの変更)には反映されなかった。useEffectでのsetStateはESLintの
  // react-hooks/set-state-in-effectに引っかかる(カスケード再レンダーの原因になりうる)
  // ため、Reactが推奨する「レンダー中に前回値と比較して調整する」パターンを使う
  // (https://react.dev/reference/react/useState#storing-information-from-previous-renders)。
  // パラメータが無い場合は該当フィールドをfilterValueから削除する(DataFilterMultipleは
  // 未指定キーをfield.initialValueとして扱うため、削除=絞り込み無しに戻すことになる)。
  const searchParamsString = searchParams.toString();
  const [syncedSearchParamsString, setSyncedSearchParamsString] = useState(searchParamsString);
  if (searchParamsString !== syncedSearchParamsString) {
    setSyncedSearchParamsString(searchParamsString);
    const category = searchParams.get("category");
    const keyword = searchParams.get("keyword");
    setFilterValue((prev) => {
      const next = { ...prev };
      if (category) next.category = category;
      else delete next.category;
      if (keyword) next.keywords = [keyword];
      else delete next.keywords;
      return next;
    });
    resetPage();
  }

  function handleFilterChange(next: DataFilterMultipleValue) {
    setFilterValue(next);
    resetPage();
  }

  function handleSortChange(next: string) {
    setSortValue(next as QuizSortValue);
    resetPage();
  }

  return (
    <Card
      padding="$2"
      $md={{padding:"$6"}}
      gap="$6"
      backgroundColor="white">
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
      {quizzesStatus === "loading" || quizzesStatus === "idle" ? (
        <Text>読み込み中...</Text>
      ) : quizzesStatus === "error" ? (
        <Text color="$red9">{quizzesError}</Text>
      ) : (
        <>
          <LayoutList
            data={items}
            itemConfig={QUIZ_LIST_ITEMS_CONFIG}
            getRowKey={(row) => row.id}
            onItemClick={(row) => router.push(`/quiz/${row.id}`)}
            rowMenu={(row) => (
              <QuizRowMenu row={row} onDeleted={() => useQuizStore.getState().fetchList({ limit: 100 })} />
            )}
          />
          {pageCount > 1 && (
            <DataPagination page={page} pageCount={pageCount} totalCount={totalCount} onPageChange={setPage} />
          )}
        </>
      )}
    </Card>
  );
}

// useSearchParams()を使うコンポーネントはSuspense境界の中に置く必要がある
// (src/app/(pages)/(auth)/login/page.tsxと同じパターン)。
export default function QuizListPage() {
  return (
    <Suspense fallback={null}>
      <QuizListPageContent />
    </Suspense>
  );
}
