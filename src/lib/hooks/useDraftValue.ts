"use client";

import { useState } from "react";

// 確定操作を挟む編集用の下書き値を管理する
export function useDraftValue<T>(value: T, onChange: (value: T) => void) {
  const [draft, setDraft] = useState<T>(value);

  // 下書きを確定済みの値に戻す
  function resync() {
    setDraft(value);
  }

  // 下書きを確定し外部へ反映する
  function commit(next: T = draft) {
    setDraft(next);
    onChange(next);
  }

  return { draft, setDraft, resync, commit };
}
