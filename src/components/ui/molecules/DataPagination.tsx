"use client";

import { Button, Text, XStack } from "tamagui";

// 指定ページ分のデータだけを配列から切り出す
export function paginateData<T>(data: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return data.slice(start, start + pageSize);
}

type DataPaginationProps = {
  page: number;
  pageCount: number;
  totalCount: number;
  onPageChange: (page: number) => void;
};

// 前へ/次へボタンと現在ページ・総件数を表示するページネーションUI
export function DataPagination({ page, pageCount, totalCount, onPageChange }: DataPaginationProps) {
  return (
    <XStack gap="$3" alignItems="center" marginBottom="$10" justifyContent="flex-end" flexWrap="wrap">
      <Button size="$2" disabled={page <= 1} onPress={() => onPageChange(page - 1)}>
        前へ
      </Button>
      <Text>
        {page} / {pageCount} ページ(全{totalCount}件)
      </Text>
      <Button size="$2" disabled={page >= pageCount} onPress={() => onPageChange(page + 1)}>
        次へ
      </Button>
    </XStack>
  );
}
