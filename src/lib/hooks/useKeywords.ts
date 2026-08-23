"use client";

import { useAutoFetch } from "@/lib/hooks/useAutoFetch";
import { useKeywordStore } from "@/lib/stores/keyword-store";

// キーワード一覧を取得する
export function useKeywords() {
  const { items, status, error, fetch } = useKeywordStore();

  useAutoFetch(status, fetch);

  return { keywords: items, status, error };
}
