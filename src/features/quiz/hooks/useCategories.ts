"use client";

import { useAutoFetch } from "@/hooks/useAutoFetch";
import { useCategoryStore } from "@/features/quiz/stores/category-store";

// カテゴリー一覧を取得する
export function useCategories() {
  const { items, status, error, fetch } = useCategoryStore();

  useAutoFetch(status, fetch);

  return { categories: items, status, error };
}
