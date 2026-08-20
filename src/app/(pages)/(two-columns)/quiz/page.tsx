"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "tamagui";
import SelectGroupWithLabel from "@/components/parts/form/SelectGroupWithLabel";
import { LayoutList } from "@/components/layout/list/LayoutList";
import {
  DataFilterMultiple,
  applyDataFilterMultiple,
  type DataFilterMultipleValue,
} from "@/components/parts/data/DataFilterMultiple";
import { DataPagination } from "@/components/parts/data/DataPagination";
import { useFilterSortPagination } from "@/lib/hooks/useFilterSortPagination";
import { QUIZ_LIST_ITEMS_CONFIG, type QuizRow } from "@/components/parts/quiz/QuizListItemsConfig";
import { QUIZ_CATEGORIES, QUIZ_FILTER_FIELDS, QUIZ_KEYWORD_SUGGESTIONS } from "./quizFilterFields";
import { StyledHeader } from "@/components/parts/styled/StyledHeader";
import { ButtonWithSheet } from "@/components/parts/sheet/ButtonWithSheet";
import { LayoutListRowMenu } from "@/components/layout/list/LayoutListRowMenu";

const QUIZ_LIST_DATA: QuizRow[] = Array.from({ length: 24 }, (_, index) => {
  const keywordStart = index % QUIZ_KEYWORD_SUGGESTIONS.length;
  const pickKeyword = (offset: number) =>
    QUIZ_KEYWORD_SUGGESTIONS[(keywordStart + offset) % QUIZ_KEYWORD_SUGGESTIONS.length];

  return {
    id: String(index + 1),
    タイトル: `クイズ${index + 1}: サンプル問題`,
    カテゴリ: QUIZ_CATEGORIES[index % QUIZ_CATEGORIES.length],
    キーワード1: pickKeyword(0),
    キーワード2: pickKeyword(1),
    キーワード3: pickKeyword(2),
    お気に入り: index % 3 === 0,
    間違えた問題: index % 4 === 0,
    作成日: `2026-07-${String((index % 28) + 1).padStart(2, "0")}`,
  };
});

type QuizSortValue = "newest" | "oldest";

const QUIZ_SORT_OPTIONS = [
  { value: "newest", label: "新しい順" },
  { value: "oldest", label: "古い順" },
];

function applyQuizSort(data: QuizRow[], value: QuizSortValue): QuizRow[] {
  const sorted = [...data].sort((a, b) => a.作成日.localeCompare(b.作成日));
  return value === "newest" ? sorted.reverse() : sorted;
}

// QUIZ_FILTER_FIELDSはモジュールスコープの定数なのでこの関数自体の参照も安定する
// (useFilterSortPaginationのuseMemoの依存配列に渡すため、レンダーのたびに新しい
// 関数を作らないようにしている)。
function applyQuizFilter(data: QuizRow[], value: DataFilterMultipleValue): QuizRow[] {
  return applyDataFilterMultiple(data, QUIZ_FILTER_FIELDS, value);
}

export default function QuizListPage() {
  const router = useRouter();
  const [filterValue, setFilterValue] = useState<DataFilterMultipleValue>({});
  const [sortValue, setSortValue] = useState<QuizSortValue>("newest");

  const { items, page, pageCount, totalCount, setPage, resetPage } = useFilterSortPagination<
    QuizRow,
    DataFilterMultipleValue,
    QuizSortValue
  >(QUIZ_LIST_DATA, {
    filterValue,
    sortValue,
    applyFilter: applyQuizFilter,
    applySort: applyQuizSort,
    pageSize: 8,
  });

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
      padding="$6"
      gap="$6"
      backgroundColor="white">
      <StyledHeader label="クイズ" />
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
      <LayoutList
        data={items}
        itemConfig={QUIZ_LIST_ITEMS_CONFIG}
        onItemClick={(row) => router.push(`/quiz/${row.id}`)}
        rowMenu={(row) => (
          <LayoutListRowMenu
            onEdit={() => console.log("edit", row.id)}
            onDelete={() => console.log("delete", row.id)}
          />
        )}
      />
      {pageCount > 1 && (
        <DataPagination page={page} pageCount={pageCount} totalCount={totalCount} onPageChange={setPage} />
      )}
    </Card>
  );
}
