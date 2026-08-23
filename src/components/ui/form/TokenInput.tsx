"use client";

import type { ReactElement } from "react";
import { cloneElement, useState } from "react";
import { Form, XStack, YStack } from "tamagui";
import { StyledButton } from "@/components/ui/primitives/StyledButton";

import TokenField from "@/components/ui/form/TokenField";

type TokenInputChildProps = {
  value?: string;
  defaultValue?: string;
  onChangeText?: (text: string) => void;
};

export type TokenInputProps = {
  /** InputSimpleText や Tamagui の Input、InputSuggestなどを1つ渡す
   *  (value/defaultValue/onChangeTextを中継するものであれば何でもよい) */
  children: ReactElement<TokenInputChildProps>;
  /** 追加前の入力チェック */
  onBeforeSubmit?: () => boolean | Promise<boolean>;
  /** 登録できるトークン数の上限(未指定なら無制限) */
  maxTokens?: number;
  /** 1トークンあたりの最大文字数(未指定なら無制限)。超える場合は追加しない */
  maxLength?: number;
  /** 制御したい場合のトークン配列。省略時は内部stateで管理する(非制御、既存動作のまま) */
  value?: string[];
  /** valueを指定した場合、トークンの追加/削除のたびに呼ばれる */
  onChange?: (tokens: string[]) => void;
};

// 入力欄と追加ボタン、登録済みトークン一覧をまとめて扱うタグ入力コンポーネント
export default function TokenInput({
  children,
  onBeforeSubmit,
  maxTokens,
  maxLength,
  value,
  onChange,
}: TokenInputProps) {
  // 入力中の文字列
  const [inputValue, setInputValue] = useState(
    children.props.value ?? children.props.defaultValue ?? ""
  );

  // 登録済みトークン(valueが渡されていればそちらが真実の値になる制御コンポーネント、
  // 未指定なら内部stateで管理する非制御コンポーネントとして動く)
  const [internalTokens, setInternalTokens] = useState<string[]>([]);
  const tokens = value ?? internalTokens;
  const setTokens = onChange ?? setInternalTokens;

  const isFull = maxTokens !== undefined && tokens.length >= maxTokens;

  // 入力中の文字列を検証したうえでトークンとして追加する
  async function addToken() {
    const text = inputValue.trim();

    // 空文字・重複・上限・文字数超過なら追加しない
    if (!text) return;
    if (tokens.includes(text)) return;
    if (isFull) return;
    if (maxLength !== undefined && text.length > maxLength) return;

    // 追加前チェックがあれば実行して確認する
    if (onBeforeSubmit) {
      const ok = await onBeforeSubmit();
      // 確認が拒否されたら追加を中断
      if (!ok) return;
    }

    setTokens([...tokens, text]);
    setInputValue("");
  }

  // 指定トークンを一覧から取り除く
  function removeToken(token: string) {
    setTokens(tokens.filter((t) => t !== token));
  }

  // 子のInputへvalueとonChangeTextを注入。InputSuggestのようなラッパーコンポーネントも
  // 同じvalue/onChangeText契約(SuggestibleInputProps互換)に対応していれば、
  // TokenInput側で特別扱いすることなくそのままネストして使える。
  const clonedChild = cloneElement(children, {
    value: inputValue,
    onChangeText: setInputValue,
  });

  return (
    <YStack gap="$2">
      <Form
        gap="$2"
        onSubmit={addToken}
      >
        <XStack gap="$2" flexWrap="wrap">
          {clonedChild}
          <Form.Trigger asChild>
            <StyledButton disabled={isFull}>
              追加
            </StyledButton>
          </Form.Trigger>
        </XStack>
      </Form>
      <TokenField
        tokens={tokens}
        onRemove={removeToken}
      />
    </YStack>
  );
}
