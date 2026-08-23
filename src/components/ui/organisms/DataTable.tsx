"use client";

import type { ReactNode } from "react";
import { memo, useState } from "react";
import type { SizeTokens } from "tamagui";
import { XStack, YStack } from "tamagui";
import { DataFilter, applyDataFilter } from "@/components/ui/molecules/DataFilter";
import type { DataFilterFieldConfig, DataFilterValue } from "@/components/ui/molecules/DataFilter";
import { DataSort, applyDataSort } from "@/components/ui/molecules/DataSort";
import type { DataSortFieldConfig, DataSortValue } from "@/components/ui/molecules/DataSort";
import { DataPagination } from "@/components/ui/molecules/DataPagination";
import { LayoutTable } from "@/components/ui/organisms/LayoutTable";
import type { LayoutTableColumn } from "@/components/ui/organisms/LayoutTable";
import { useFilterSortPagination } from "@/lib/hooks/useFilterSortPagination";

export type DataTableProps<T extends Record<string, ReactNode>> = {
  data: T[];
  columns?: LayoutTableColumn<T>[];
  /** 未指定(または空配列)の場合、絞り込みUI自体を表示しない */
  filterFields?: DataFilterFieldConfig<T>[];
  /** 未指定(または空配列)の場合、ソートUI自体を表示しない */
  sortFields?: DataSortFieldConfig<T>[];
  onRowClick?: (row: T, index: number) => void;
  bodyMaxHeight?: number | SizeTokens;
  minWidth?: number;
  emptyPlaceholder?: ReactNode;
  /** 1ページあたりの表示件数(既定40件)。ページ数が1以下の場合、ページネーションUI自体を表示しない。 */
  pageSize?: number;
};

// 絞り込み・ソート・ページングを備えた汎用テーブルを表示する
function DataTableImpl<T extends Record<string, ReactNode>>({
  data,
  columns,
  filterFields,
  sortFields,
  onRowClick,
  bodyMaxHeight,
  minWidth,
  emptyPlaceholder,
  pageSize = 40,
}: DataTableProps<T>) {
  const [filterValue, setFilterValue] = useState<DataFilterValue<T>>(null);
  const [sortValue, setSortValue] = useState<DataSortValue<T>>(null);

  const {
    page: currentPage,
    setPage,
    resetPage,
    pageCount,
    totalCount,
    items: paginatedData,
  } = useFilterSortPagination(data, {
    filterValue,
    sortValue,
    applyFilter: applyDataFilter,
    applySort: applyDataSort,
    pageSize,
  });

  // 絞り込み条件変更時にページを1に戻す
  function handleFilterChange(next: DataFilterValue<T>) {
    setFilterValue(next);
    resetPage();
  }
  // ソート条件変更時にページを1に戻す
  function handleSortChange(next: DataSortValue<T>) {
    setSortValue(next);
    resetPage();
  }

  const hasFilter = !!filterFields?.length;
  const hasSort = !!sortFields?.length;

  return (
    <YStack gap="$3" width="100%">
      {/* 絞り込み/ソートのいずれかがあれば操作行を表示 */}
      {(hasFilter || hasSort) && (
        <XStack gap="$3" flexWrap="wrap" alignItems="flex-start">
          {/* 絞り込みフィールドがあれば表示 */}
          {hasFilter && (
            <DataFilter fields={filterFields!} value={filterValue} onChange={handleFilterChange} />
          )}
          {/* ソートフィールドがあれば表示 */}
          {hasSort && <DataSort fields={sortFields!} value={sortValue} onChange={handleSortChange} />}
        </XStack>
      )}
      <LayoutTable
        data={paginatedData}
        columns={columns}
        bodyMaxHeight={bodyMaxHeight}
        minWidth={minWidth}
        emptyPlaceholder={emptyPlaceholder}
        onRowClick={onRowClick}
      />
      {/* 2ページ以上あればページネーションを表示 */}
      {pageCount > 1 && (
        <DataPagination
          page={currentPage}
          pageCount={pageCount}
          totalCount={totalCount}
          onPageChange={setPage}
        />
      )}
    </YStack>
  );
}

// 不要な再描画を避けるためmemo化したDataTable本体
export const DataTable = memo(DataTableImpl) as typeof DataTableImpl;
