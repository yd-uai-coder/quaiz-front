"use client";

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

export const QUIZ_CATEGORIES = ["カテゴリ1", "カテゴリ2", "カテゴリ3"];

export const QUIZ_KEYWORD_SUGGESTIONS = [
  "アルゴリズム",
  "データベース",
  "ネットワーク",
  "セキュリティ",
  "プログラミング",
  "数学",
];

// カテゴリ用Selectの「すべて」を表す値。空文字列だとTamagui/Radixの内部的な
// 「未選択」扱いと衝突しうるため、明示的なsentinel値にしている。
const CATEGORY_ALL = "all";

// この絞込パネルはButtonWithSheetのSheet(zIndex={100_000})の中に表示される。
// Select/InputSuggestの候補ポップオーバーは既定zIndex(400)のままだとSheetの下に隠れて
// 見えなくなるため、Sheetを上回る値を明示的に指定する。Sheet内部は指定zIndexに対して
// ±1のオフセットをかけたレイヤーを持つため、単純な+1では飲み込まれる可能性がある。
// 桁を1つ以上余裕を持たせて確実に上回るようにしている。
const ABOVE_SHEET_ZINDEX = 1_000_000;

const categoryField = defineDataFilterMultipleField<QuizRow, string>({
  id: "category",
  label: "カテゴリ",
  initialValue: CATEGORY_ALL,
  match: (row, value) => value === CATEGORY_ALL || row.カテゴリ === value,
  render: (value, onChange) => (
    <SelectGroupWithLabel
      label="カテゴリ"
      labelWidth={80}
      width={220}
      items={[{ value: CATEGORY_ALL, label: "すべて" }, ...QUIZ_CATEGORIES.map((c) => ({ value: c, label: c }))]}
      value={value}
      onValueChange={onChange}
      zIndex={ABOVE_SHEET_ZINDEX}
      flexFrow={1}
    />
  ),
});

const favoriteField = defineDataFilterMultipleField<QuizRow, boolean>({
  id: "favoriteOnly",
  label: "お気に入り",
  initialValue: false,
  match: (row, value) => !value || row.お気に入り,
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
  match: (row, value) => !value || row.間違えた問題,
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

// キーワードは複数(最大3件)登録でき、クイズ自身のキーワード1〜3のいずれかと一致すれば
// 表示対象(OR)。TokenInput(value/onChangeで制御、maxTokensで上限指定)にInputSuggestを
// そのままネストして使う(InputSuggestがvalue/onChangeTextを中継できるよう改良済みのため、
// TokenInput側は何も特別扱いしていない)。
const keywordsField = defineDataFilterMultipleField<QuizRow, string[]>({
  id: "keywords",
  label: "キーワード",
  initialValue: [],
  match: (row, value) =>
    value.length === 0 || value.some((kw) => [row.キーワード1, row.キーワード2, row.キーワード3].includes(kw)),
  render: (value, onChange) => (
      <TokenInput
        flexFrow={2}
        value={value}
        onChange={onChange}
        maxTokens={KEYWORDS_MAX_COUNT}
        maxLength={KEYWORD_MAX_LENGTH}
      >
        <InputSuggest suggestions={QUIZ_KEYWORD_SUGGESTIONS} zIndex={ABOVE_SHEET_ZINDEX}>
          <InputSimpleText label="キーワード" placeholder="例: アルゴリズム" labelWidth={80} width={220} marginBottom={0} />
        </InputSuggest>
      </TokenInput>
  ),
});

export const QUIZ_FILTER_FIELDS: DataFilterMultipleFieldConfig<QuizRow>[] = [
  categoryField,
  keywordsField,
  favoriteField,
  incorrectField,
];
