"use client";

import { useAutoFetch } from "@/lib/hooks/useAutoFetch";
import { useUserStore } from "@/lib/stores/user-store";

export function useUserSummary() {
  const { summary, summaryStatus, summaryError, fetchSummary } = useUserStore();

  useAutoFetch(summaryStatus, fetchSummary);

  return { summary, status: summaryStatus, error: summaryError };
}
