"use client";

import { YStack } from "tamagui";
import SelectGroupWithLabel from "@/components/parts/form/SelectGroupWithLabel";
import { CheckboxWithLabel } from "@/components/parts/form/CheckboxWithLabel";
import { InputSuggest } from "@/components/parts/form/input/InputSuggest";
import InputSimpleText from "@/components/parts/form/input/InputSimpleText";
import TokenInput from "@/components/parts/form/TokenInput";
import {
  defineDataFilterMultipleField,
  type DataFilterMultipleFieldConfig,
} from "@/components/parts/data/DataFilterMultiple";
import type { QuizRow } from "@/components/parts/quiz/QuizListItemsConfig";
import { useCategories } from "@/lib/hooks/useCategories";
import { useDifficultyLevels } from "@/lib/hooks/useDifficultyLevels";
import { useKeywords } from "@/lib/hooks/useKeywords";

// カテゴリ用Selectの「すべて」を表す値。空文字列だとTamagui/Radixの内部的な
// 「未選択」扱いと衝突しうるため、明示的なsentinel値にしている。
const CATEGORY_ALL = "all";
const DIFFICULTY_ALL = "all";

// この絞込パネルはButtonWithSheetのSheet(zIndex={100_000})の中に表示される。
// Select/InputSuggestの候補ポップオーバーは既定zIndex(400)のままだとSheetの下に隠れて
// 見えなくなるため、Sheetを上回る値を明示的に指定する。Sheet内部は指定zIndexに対して
// ±1のオフセットをかけたレイヤーを持つため、単純な+1では飲み込まれる可能性がある。
// 桁を1つ以上余裕を持たせて確実に上回るようにしている。
const ABOVE_SHEET_ZINDEX = 1_000_000;

// フィールド定義自体(QUIZ_FILTER_FIELDS)はモジュールスコープの定数のためhookを直接
// 呼べない。renderが返すJSX要素として小さなコンポーネントを介することでフックの
// ルールを満たしつつ、カテゴリ一覧を実データ(useCategories)から取得する。
function CategoryFilterSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const { categories } = useCategories();
  return (
    <SelectGroupWithLabel
      label="カテゴリー"
      labelWidth={60}
      items={[{ value: CATEGORY_ALL, label: "すべて" }, ...categories.map((c) => ({ value: c.id, label: c.name }))]}
      value={value}
      onValueChange={onChange}
      zIndex={ABOVE_SHEET_ZINDEX}
    />
  );
}

const categoryField = defineDataFilterMultipleField<QuizRow, string>({
  id: "category",
  label: "カテゴリ",
  initialValue: CATEGORY_ALL,
  match: (row, value) => value === CATEGORY_ALL || row.category.id === value,
  render: (value, onChange) => <CategoryFilterSelect value={value} onChange={onChange} />,
});

// カテゴリと同じ理由でラッパーコンポーネントを介してuseDifficultyLevelsを呼ぶ。
function DifficultyFilterSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const { difficultyLevels } = useDifficultyLevels();
  return (
    <SelectGroupWithLabel
      label="むずかしさ"
      labelWidth={60}
      items={[
        { value: DIFFICULTY_ALL, label: "すべて" },
        ...difficultyLevels.map((d) => ({ value: d.id, label: d.name })),
      ]}
      value={value}
      onValueChange={onChange}
      zIndex={ABOVE_SHEET_ZINDEX}
    />
  );
}

const difficultyField = defineDataFilterMultipleField<QuizRow, string>({
  id: "difficulty",
  label: "むずかしさ",
  initialValue: DIFFICULTY_ALL,
  match: (row, value) => value === DIFFICULTY_ALL || row.difficulty_level.id === value,
  render: (value, onChange) => <DifficultyFilterSelect value={value} onChange={onChange} />,
});

const favoriteField = defineDataFilterMultipleField<QuizRow, boolean>({
  id: "favoriteOnly",
  label: "お気に入り",
  initialValue: false,
  match: (row, value) => !value || (row.my_attempt?.is_favorite ?? false),
  render: (value, onChange) => (
    <CheckboxWithLabel
      label="お気に入りのみ"
      checked={value}
      onCheckedChange={(checked) => onChange(checked === true)}
      marginBottom={0}
    />
  ),
});

const incorrectField = defineDataFilterMultipleField<QuizRow, boolean>({
  id: "incorrectOnly",
  label: "間違えた問題",
  initialValue: false,
  match: (row, value) => !value || row.my_attempt?.corrected === false,
  render: (value, onChange) => (
    <CheckboxWithLabel
      label="間違えた問題のみ"
      checked={value}
      onCheckedChange={(checked) => onChange(checked === true)}
      marginBottom={0}
      alignItems="center"
    />
  ),
});

const KEYWORDS_MAX_COUNT = 3;
const KEYWORD_MAX_LENGTH = 10;

// カテゴリと同じ理由でラッパーコンポーネントを介してuseKeywordsを呼ぶ。TokenInput
// (value/onChangeで制御、maxTokensで上限指定)にInputSuggestをそのままネストして使う
// (InputSuggestがvalue/onChangeTextを中継できるよう改良済みのため、TokenInput側は
// 何も特別扱いしていない)。
function KeywordsFilterInput({
  value,
  onChange,
}: {
  value: string[];
  onChange: (value: string[]) => void;
}) {
  const { keywords } = useKeywords();
  return (
    <YStack gap="$6">
      <TokenInput
        value={value}
        onChange={onChange}
        maxTokens={KEYWORDS_MAX_COUNT}
        maxLength={KEYWORD_MAX_LENGTH}
      >
        <InputSuggest suggestions={keywords.map((k) => k.keyword)} zIndex={ABOVE_SHEET_ZINDEX}>
          <InputSimpleText label="キーワード" placeholder="例: アルゴリズム" labelWidth={60} marginBottom={0} />
        </InputSuggest>
      </TokenInput>
    </YStack>
  );
}

// キーワードは複数(最大3件)登録でき、クイズ自身のキーワードのいずれかと一致すれば
// 表示対象(OR)。
const keywordsField = defineDataFilterMultipleField<QuizRow, string[]>({
  id: "keywords",
  label: "キーワード",
  initialValue: [],
  match: (row, value) =>
    value.length === 0 || value.some((kw) => row.keywords.some((k) => k.keyword === kw)),
  render: (value, onChange) => <KeywordsFilterInput value={value} onChange={onChange} />,
});

export const QUIZ_FILTER_FIELDS: DataFilterMultipleFieldConfig<QuizRow>[] = [
  categoryField,
  difficultyField,
  keywordsField,
  favoriteField,
  incorrectField,
];
