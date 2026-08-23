"use client";

import { useMemo } from "react";

export type YearMonth = { year: number; month: number };

// 基準の年月から遡ったsize件分の年月配列を作る
export function useTrailingWindow(end: YearMonth, size: number): YearMonth[] {
  return useMemo(() => {
    const window: YearMonth[] = [];
    let y = end.year;
    let m = end.month;
    // 基準月から1か月ずつ遡って積み上げる
    for (let i = 0; i < size; i++) {
      window.unshift({ year: y, month: m });
      m -= 1;
      // 1月より前なら前年12月に繰り下げる
      if (m < 1) {
        m = 12;
        y -= 1;
      }
    }
    return window;
  }, [end.year, end.month, size]);
}
