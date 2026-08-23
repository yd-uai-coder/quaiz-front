"use client";

import type { ReactNode } from "react";
import { useHasMounted } from "@/lib/hooks/useHasMounted";

// マウント完了後にのみchildrenを描画しハイドレーション不一致を防ぐ
export function ClientOnly({ children }: { children: ReactNode }) {
  // マウント前は何も描画しない
  if (!useHasMounted()) {
    return null;
  }

  return <>{children}</>;
}
