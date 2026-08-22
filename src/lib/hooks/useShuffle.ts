"use client";

import { useMemo, useState } from "react";
import { useHasMounted } from "@/lib/hooks/useHasMounted";

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Fisher-Yatesアルゴリズムで配列をシャッフルする。useHasMountedがfalseの間(サーバー描画・
 * 初回クライアント描画)はitemsをそのまま返し、マウント後にhasMountedがtrueへ切り替わった
 * タイミングで初めてシャッフルする(Math.random()由来のhydrationミスマッチを避けるため)。
 * この初回シャッフルにより、このフックを呼ぶコンポーネントがマウントされるたびに並び順が
 * 変わる。reshuffle()を呼ぶと任意のタイミングで再シャッフルできる。
 *
 * items.length(件数)の変化でも再シャッフルする。hasMountedはhydration後の最初の
 * クライアントレンダーでほぼ即座にtrueへ切り替わるため、itemsが非同期取得中でまだ
 * 空配列の場合、そのタイミングで「空配列をシャッフルした空配列」が確定してしまい、
 * 後からデータが届いても(items自体は依存配列に含めていないため)再計算されず空のまま
 * 固まるバグがあった。items自体(参照)は引き続き依存配列から除外する(呼び出し元が
 * 毎レンダー新しい配列参照を渡してくる場合に無駄な再シャッフルをしないため)。
 */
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

  function reshuffle() {
    setVersion((v) => v + 1);
  }

  return { items: shuffled, reshuffle };
}
