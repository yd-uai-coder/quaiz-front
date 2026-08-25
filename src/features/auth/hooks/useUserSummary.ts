"use client";

import { useEffect } from "react";
import { useUserStore } from "@/features/auth/stores/user-store";

// ユーザーの正解数/回答数の集計を取得する
export function useUserSummary() {
  const { summary, summaryStatus, summaryError, fetchSummary } = useUserStore();

  // マウント毎に呼ぶが、実際に通信するかはfetchSummary内のキャッシュ鮮度判定に委ねる
  // (回答後はinvalidateSummary()でキャッシュが無効化され、マイページ再訪時に再取得される)。
  useEffect(() => {
    fetchSummary();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { summary, status: summaryStatus, error: summaryError };
}
