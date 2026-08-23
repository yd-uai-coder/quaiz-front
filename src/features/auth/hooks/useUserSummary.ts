"use client";

import { useAutoFetch } from "@/hooks/useAutoFetch";
import { useUserStore } from "@/features/auth/stores/user-store";

// ユーザーの正解数/回答数の集計を取得する
export function useUserSummary() {
  const { summary, summaryStatus, summaryError, fetchSummary } = useUserStore();

  useAutoFetch(summaryStatus, fetchSummary);

  return { summary, status: summaryStatus, error: summaryError };
}
