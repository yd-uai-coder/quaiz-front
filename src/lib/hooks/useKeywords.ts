"use client";

import { useAutoFetch } from "@/lib/hooks/useAutoFetch";
import { useKeywordStore } from "@/lib/stores/keyword-store";

export function useKeywords() {
  const { items, status, error, fetch } = useKeywordStore();

  useAutoFetch(status, fetch);

  return { keywords: items, status, error };
}
