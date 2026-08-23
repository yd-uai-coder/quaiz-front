"use client";

import { useState } from "react";
import { Button, Popover, XStack, YStack } from "tamagui";
import { CheckboxGroup } from "@/components/ui/molecules/CheckboxGroup";
import InputNumber from "@/components/ui/molecules/InputNumber";
import SelectGroupWithLabel from "@/components/ui/molecules/SelectGroupWithLabel";
import { useDraftValue } from "@/lib/hooks/useDraftValue";

export type DataFilterFieldConfig<T> =
  | { key: keyof T; label: string; type: "range"; min?: number; max?: number; step?: number }
  | { key: keyof T; label: string; type: "select"; options: string[] }
  | { key: keyof T; label: string; type: "checkbox"; options: string[] };

// 常に1キー分の条件のみを保持する(複数条件の同時適用は現状非対応)。nullは「絞り込み無し」。
export type DataFilterValue<T> =
  | { key: keyof T; type: "range"; min?: number; max?: number }
  | { key: keyof T; type: "select"; value: string }
  | { key: keyof T; type: "checkbox"; values: string[] }
  | null;

// 絞り込み条件(range/select/checkbox)に応じて行データを抽出する
export function applyDataFilter<T>(data: T[], value: DataFilterValue<T>): T[] {
  // 条件未設定なら全件そのまま返す
  if (!value) return data;
  // 行ごとに条件へ一致するか判定する
  return data.filter((row) => {
    const raw = row[value.key];
    // 数値の範囲条件を判定する
    if (value.type === "range") {
      const num = Number(raw);
      // 数値化できなければ除外
      if (Number.isNaN(num)) return false;
      // 下限を下回れば除外
      if (value.min !== undefined && num < value.min) return false;
      // 上限を上回れば除外
      if (value.max !== undefined && num > value.max) return false;
      return true;
    }
    // 単一選択条件の完全一致を判定する
    if (value.type === "select") {
      return String(raw) === value.value;
    }
    // チェックボックス条件(未選択なら全件通過)を判定する
    return value.values.length === 0 || value.values.includes(String(raw));
  });
}

type DataFilterProps<T> = {
  fields: DataFilterFieldConfig<T>[];
  value: DataFilterValue<T>;
  onChange: (value: DataFilterValue<T>) => void;
  buttonLabel?: string;
};

// 空文字ならundefined、それ以外は数値に変換する
function parseOptionalNumber(text: string): number | undefined {
  return text.trim() === "" ? undefined : Number(text);
}

// Popoverで絞り込み条件を編集し、適用ボタンで確定させるコンポーネント
export function DataFilter<T>({
  fields,
  value,
  onChange,
  buttonLabel = "絞り込み",
}: DataFilterProps<T>) {
  const [open, setOpen] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string>(
    value ? String(value.key) : String(fields[0]?.key ?? ""),
  );
  const { draft: draftValue, setDraft: setDraftValue, resync: resyncDraft, commit: commitDraft } =
    useDraftValue<DataFilterValue<T>>(value, onChange);

  const selectedField = fields.find((field) => String(field.key) === selectedKey);
  // ボタンのラベルは適用済みのvalueから算出する(下書き編集中にちらつかないようにするため)。
  const activeField = value ? fields.find((field) => String(field.key) === String(value.key)) : undefined;

  // range型の下書き値の上限/下限を更新する
  function updateRange(patch: { min?: number; max?: number }) {
    // range型のフィールド選択中でなければ何もしない
    if (!selectedField || selectedField.type !== "range") return;
    const current =
      draftValue && draftValue.type === "range" && String(draftValue.key) === selectedKey
        ? draftValue
        : null;
    setDraftValue({
      key: selectedField.key,
      type: "range",
      min: "min" in patch ? patch.min : current?.min,
      max: "max" in patch ? patch.max : current?.max,
    });
  }

  // Popover開閉時に下書きを適用済み値へ再同期する
  function handleOpenChange(next: boolean) {
    // 開くタイミングで下書きを初期化する
    if (next) {
      resyncDraft();
      setSelectedKey(value ? String(value.key) : String(fields[0]?.key ?? ""));
    }
    setOpen(next);
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange} placement="bottom-start">
      <Popover.Trigger asChild>
        <Button borderColor="$color7" alignSelf="flex-end" marginBottom="$3" {...{ suppressHydrationWarning: true }}>
          {value && activeField ? `絞り込み: ${activeField.label}` : buttonLabel}
        </Button>
      </Popover.Trigger>
      {/* Popover.Contentは既定でbackgroundColorを持たず、ページ背景色($background)と
          同化して視認性が低くなる(borderとelevationの影だけでは弱い)。$color2(テーブル
          ヘッダー等、既存箇所で「背景から浮かせたい面」に使っているのと同じトークン)を
          明示指定して背景から視覚的に分離させている。 */}
      <Popover.Content
        zIndex={400}
        padding="$3"
        borderWidth={1}
        borderColor="$borderColor"
        backgroundColor="$color2"
        elevation="$4"
      >
        <YStack gap="$3" width={280}>
          <SelectGroupWithLabel
            label="絞り込み"
            items={fields.map((field) => ({ value: String(field.key), label: field.label }))}
            value={selectedKey}
            onValueChange={setSelectedKey}
            renderValue={(v) => fields.find((field) => String(field.key) === v)?.label}
            width="100%"
            zIndex={500}
          />

          {/* range型なら上下限入力を表示 */}
          {selectedField?.type === "range" && (
            <YStack gap="$2">
              <InputNumber
                label="下限"
                width="100%"
                value={
                  draftValue &&
                  draftValue.type === "range" &&
                  String(draftValue.key) === selectedKey &&
                  draftValue.min !== undefined
                    ? String(draftValue.min)
                    : ""
                }
                onChangeText={(text) => updateRange({ min: parseOptionalNumber(text) })}
              />
              <InputNumber
                label="上限"
                width="100%"
                value={
                  draftValue &&
                  draftValue.type === "range" &&
                  String(draftValue.key) === selectedKey &&
                  draftValue.max !== undefined
                    ? String(draftValue.max)
                    : ""
                }
                onChangeText={(text) => updateRange({ max: parseOptionalNumber(text) })}
              />
            </YStack>
          )}

          {/* select型なら単一選択UIを表示 */}
          {selectedField?.type === "select" && (
            <SelectGroupWithLabel
              label={selectedField.label}
              labelWidth="$5"
              items={selectedField.options.map((option) => ({ value: option, label: option }))}
              value={
                draftValue && draftValue.type === "select" && String(draftValue.key) === selectedKey
                  ? draftValue.value
                  : undefined
              }
              onValueChange={(nextValue) =>
                setDraftValue({ key: selectedField.key, type: "select", value: nextValue })
              }
              renderValue={(v) => selectedField.options.find((option) => option === v)}
              width="100%"
              zIndex={500}
            />
          )}

          {/* checkbox型なら複数選択UIを表示 */}
          {selectedField?.type === "checkbox" && (
            <CheckboxGroup
              items={selectedField.options.map((option) => ({ value: option, label: option }))}
              value={
                draftValue && draftValue.type === "checkbox" && String(draftValue.key) === selectedKey
                  ? draftValue.values
                  : []
              }
              onValueChange={(values) =>
                setDraftValue({ key: selectedField.key, type: "checkbox", values })
              }
              width="100%"
            />
          )}

          <XStack justifyContent="flex-end" gap="$2">
            <Button
              size="$2"
              chromeless
              disabled={!value}
              onPress={() => commitDraft(null)}
            >
              クリア
            </Button>
            <Button
              size="$2"
              onPress={() => {
                commitDraft();
                setOpen(false);
              }}
            >
              適用
            </Button>
          </XStack>
        </YStack>
      </Popover.Content>
    </Popover>
  );
}
