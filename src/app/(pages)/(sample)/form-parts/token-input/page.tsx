"use client";

import  TokenInput  from "@/components/ui/organisms/TokenInput";
import { InputSuggest } from "@/components/ui/molecules/InputSuggest";
import InputSimpleText from "@/components/ui/molecules/InputSimpleText";
import { Text, YStack } from "tamagui";
import { StyledInput } from "@/components/ui/atoms/StyledInput";
import { Breadcrumb } from "@/components/ui/molecules/Breadcrumb";

const SUGGESTIONS = ["ラーメン", "うどん", "そば", "カレー", "寿司", "焼肉"];

export default function tokenInputPage() {
  return(
    <YStack maxWidth={800} gap="$6">
      <Breadcrumb
        pageTitle="トークン入力(タグ付け)"
        description={"追加ボタン、またはEnterキーを押すと入力したテキストをトークンとして一覧に保持します。\n追加したテキストは✕ボタンで一覧から削除できます。"}
      />
      <TokenInput>
        <StyledInput/>
      </TokenInput>

      <YStack gap="$2">
        <Text fontSize="$5" fontWeight="700">InputSuggestをネストした例</Text>
        <Text color="$color9" fontSize="$2">
          候補をタイピングまたはクリックで選択し、「追加」で確定できます。
        </Text>
        <TokenInput>
          <InputSuggest suggestions={SUGGESTIONS}>
            <InputSimpleText label="料理名" placeholder="例: ラーメン" labelWidth={80} width={260} />
          </InputSuggest>
        </TokenInput>
      </YStack>

      <YStack gap="$2">
        <Text fontSize="$5" fontWeight="700">上限件数(maxTokens)を指定した例</Text>
        <Text color="$color9" fontSize="$2">
          3件登録すると「追加」ボタンが無効化されます。
        </Text>
        <TokenInput maxTokens={3}>
          <StyledInput/>
        </TokenInput>
      </YStack>
    </YStack>
  );
}
