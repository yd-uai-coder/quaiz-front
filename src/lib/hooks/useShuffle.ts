"use client";

import { useMemo, useState } from "react";
import { useHasMounted } from "@/lib/hooks/useHasMounted";

// Fisher-Yatesアルゴリズムで配列をシャッフルする
function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  // 末尾から順にランダムな位置と入れ替える
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// マウント後に配列をシャッフルし、再シャッフル操作も提供する
export function useShuffle<T>(items: T[]) {
  const hasMounted = useHasMounted();
  const [version, setVersion] = useState(0);

  const shuffled = useMemo(
    () => (hasMounted ? shuffle(items) : items),
    // items自体の参照変化では再シャッフルしない(呼び出し元が毎レンダー新しい配列参照を
    // 渡してくる場合でも、マウント時とreshuffle()呼び出し時のみシャッフルする設計のため)。
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [hasMounted, version, items.length],
  );

  // バージョンを更新して再シャッフルを促す
  function reshuffle() {
    setVersion((v) => v + 1);
  }

  return { items: shuffled, reshuffle };
}
