"use client";

import { XStack } from "tamagui";
import SelectGroupWithLabel from "@/components/ui/molecules/SelectGroupWithLabel";

export type DataSortFieldConfig<T> = { key: keyof T; label: string };
export type DataSortValue<T> = { key: keyof T; direction: "asc" | "desc" } | null;

const NO_SORT_VALUE = "__none__";

// 指定キー・向きで配列をコピーしてソートする
export function applyDataSort<T>(data: T[], value: DataSortValue<T>): T[] {
  // ソート条件未設定なら元配列のまま返す
  if (!value) return data;
  const { key, direction } = value;
  // 2件ずつ比較して並び替える
  return [...data].sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    const cmp =
      typeof av === "number" && typeof bv === "number"
        ? av - bv
        : String(av).localeCompare(String(bv), "ja");
    return direction === "asc" ? cmp : -cmp;
  });
}

type DataSortProps<T> = {
  fields: DataSortFieldConfig<T>[];
  value: DataSortValue<T>;
  onChange: (value: DataSortValue<T>) => void;
};

// ソート対象キーと昇順/降順を選択させるUI
export function DataSort<T>({ fields, value, onChange }: DataSortProps<T>) {
  const keyItems = [
    { value: NO_SORT_VALUE, label: "並び替えなし" },
    // 各フィールドを選択肢化する
    ...fields.map((field) => ({ value: String(field.key), label: field.label })),
  ];
  const directionItems = [
    { value: "asc", label: "昇順" },
    { value: "desc", label: "降順" },
  ];

  // ソート対象キーの選択変更を処理する
  function handleKeyChange(nextKey: string) {
    // 「並び替えなし」ならソート解除
    if (nextKey === NO_SORT_VALUE) {
      onChange(null);
      return;
    }
    const field = fields.find((f) => String(f.key) === nextKey);
    // 該当フィールドが無ければ何もしない
    if (!field) return;
    onChange({ key: field.key, direction: value?.direction ?? "asc" });
  }

  // 昇順/降順の選択変更を処理する
  function handleDirectionChange(nextDirection: string) {
    // ソートキー未選択なら何もしない
    if (!value) return;
    onChange({ key: value.key, direction: nextDirection === "desc" ? "desc" : "asc" });
  }

  return (
    <XStack gap="$3" flexWrap="wrap" alignItems="flex-end" >
      <SelectGroupWithLabel
        label="並び替え"
        items={keyItems}
        value={value ? String(value.key) : NO_SORT_VALUE}
        onValueChange={handleKeyChange}
        renderValue={(v) => keyItems.find((item) => item.value === v)?.label}
        width={220}
      />
      <SelectGroupWithLabel
        label="順序"
        items={directionItems}
        value={value?.direction ?? "asc"}
        onValueChange={handleDirectionChange}
        renderValue={(v) => directionItems.find((item) => item.value === v)?.label}
        width={160}
        status={value ? "default" : "disabled"}
      />
    </XStack>
  );
}
