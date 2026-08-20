"use client";

import type { ReactNode } from "react";
import { XStack } from "tamagui";

// フィールド定義を「書く」時に使う型安全な形。Vはフィールドごとに文字列/配列/真偽値など
// 異なりうる。
export type DataFilterMultipleField<T, V> = {
  /** valueオブジェクト内でこのフィールドの値を保持するキー。フィールド間で一意にする */
  id: string;
  label: string;
  initialValue: V;
  /** このフィールドの値がrowに一致するか。値がinitialValue(絞り込み無し)の時もtrueを返す実装にする */
  match: (row: T, value: V) => boolean;
  /** フィールドの入力UIを描画する。内部にuseStateを持つ自己完結したコンポーネントを返して構わない */
  render: (value: V, onChange: (value: V) => void) => ReactNode;
};

// フィールドごとに異なるVを持つDataFilterMultipleFieldを1配列にまとめて扱うための、
// Vを消去した形。DataFilterMultiple/applyDataFilterMultipleはこちらの形で受け取る。
export type DataFilterMultipleFieldConfig<T> = {
  id: string;
  label: string;
  initialValue: unknown;
  match: (row: T, value: unknown) => boolean;
  render: (value: unknown, onChange: (value: unknown) => void) => ReactNode;
};

// DataFilterMultipleFieldConfig<T>[]という1配列に、フィールドごとに異なる具体的なV
// (string/string[]/booleanなど)を持つフィールドをまとめて入れるための唯一の型消去境界。
// match/renderの実装自体はこの関数の呼び出し側で具体的なVのまま型安全に書けており、
// ここでの型消去は異種のVを1配列に混在させる以上避けられないトレードオフとして
// 局所化している(DataFilterMultiple.tsx全体にanyを撒かないため)。
export function defineDataFilterMultipleField<T, V>(
  field: DataFilterMultipleField<T, V>,
): DataFilterMultipleFieldConfig<T> {
  return field as unknown as DataFilterMultipleFieldConfig<T>;
}

export type DataFilterMultipleValue = Record<string, unknown>;

// DataFilter.tsxと違い、常に「登録された全フィールドの条件をAND結合」する。フィールドごとの
// 一致判定・UI描画を丸ごと呼び出し側の関数に委ねるハーネス設計にすることで、range/select/
// checkboxのような固定variantだけでは表現しづらい凝ったUI(複数値のサジェスト入力等)にも
// 対応できる汎用性を持たせている(LayoutListがitemConfigで行の描画を委ねているのと同じ考え方)。
export function applyDataFilterMultiple<T>(
  data: T[],
  fields: DataFilterMultipleFieldConfig<T>[],
  value: DataFilterMultipleValue,
): T[] {
  return data.filter((row) =>
    fields.every((field) => field.match(row, value[field.id] ?? field.initialValue)),
  );
}

export type DataFilterMultipleProps<T> = {
  fields: DataFilterMultipleFieldConfig<T>[];
  value: DataFilterMultipleValue;
  onChange: (value: DataFilterMultipleValue) => void;
};

// DataFilterのようなdraft/「適用」ボタンは持たない — 各フィールドの変更は呼び出し側へ
// 即座に伝播する(即時適用)。
export function DataFilterMultiple<T>({ fields, value, onChange }: DataFilterMultipleProps<T>) {
  return (
    <XStack gap="$2" flexWrap="wrap" alignItems="flex-start" marginHorizontal="auto">
      {fields.map((field) => (
        <XStack
          key={field.id}
          flexBasis="100%"
          $md={{
            flexBasis: "calc(35% - 8px)",
          }}
          >
          {field.render(value[field.id] ?? field.initialValue, (next) =>
            onChange({ ...value, [field.id]: next }),
          )}
        </XStack>
      ))}
    </XStack>
  );
}
