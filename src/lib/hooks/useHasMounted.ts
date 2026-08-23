"use client";

import { useSyncExternalStore } from "react";

// 変化しない購読(値は常にtrue/falseの固定スナップショット)
function subscribe() {
  return () => {};
}

// クライアントでマウント完了後にtrueを返す(hydration不一致回避用)
export function useHasMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
