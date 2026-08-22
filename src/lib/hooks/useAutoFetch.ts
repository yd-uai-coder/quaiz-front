"use client";

import { useEffect } from "react";
import type { AsyncStatus } from "@/lib/api/types";

// statusが"idle"(未取得)の間だけfetchを呼ぶ。Zustandのstoreはグローバルな単一
// インスタンスのため、既に取得済み(success)のstoreを参照する別コンポーネントが
// 後からマウントしても、この判定により無駄な再フェッチをしない。
export function useAutoFetch(status: AsyncStatus, fetch: () => void) {
  useEffect(() => {
    if (status === "idle") fetch();
  }, [status, fetch]);
}
