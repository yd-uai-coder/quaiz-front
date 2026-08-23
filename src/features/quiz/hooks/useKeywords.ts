"use client";

import { useAutoFetch } from "@/hooks/useAutoFetch";
import { useKeywordStore } from "@/features/quiz/stores/keyword-store";

// キーワード一覧を取得する
export function useKeywords() {
  const { items, status, error, fetch } = useKeywordStore();

  useAutoFetch(status, fetch);

  return { keywords: items, status, error };
}
