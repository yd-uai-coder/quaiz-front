"use client";

import { useState } from "react";
import { H3, YStack } from "tamagui";
import { Breadcrumb } from "@/components/parts/breadcrumb/Breadcrumb";
import { LayoutTabs } from "@/components/layout/tabs/LayoutTabs";
import CharacterTypeRules from "@/components/parts/form/validation/CharacterTypeRules";
import CheckboxRules from "@/components/parts/form/validation/CheckboxRules";
import CrossFieldRules from "@/components/parts/form/validation/CrossFieldRules";
import DateRules from "@/components/parts/form/validation/DateRules";
import EmailRules from "@/components/parts/form/validation/EmailRules";
import LengthRules from "@/components/parts/form/validation/LengthRules";
import NumberRules from "@/components/parts/form/validation/NumberRules";
import PasswordRules from "@/components/parts/form/validation/PasswordRules";
import PhoneRules from "@/components/parts/form/validation/PhoneRules";
import PostalCodeRules from "@/components/parts/form/validation/PostalCodeRules";
import RequiredRules from "@/components/parts/form/validation/RequiredRules";
import SelectRules from "@/components/parts/form/validation/SelectRules";

// 12カテゴリを1画面に縦積みすると長大になりすぎるため、LayoutTabsでカテゴリを切り替えられる
// ようにしている。ただし12個を1つのTabsに詰め込むとタブ自体が使いにくくなるため、
// 3ブロック(各4カテゴリ)に分けて、ブロックごとに独立したLayoutTabsを配置する。

export default function ValidationsPage() {
  const [basicTab, setBasicTab] = useState("必須チェック");
  const [formatTab, setFormatTab] = useState("日付");
  const [advancedTab, setAdvancedTab] = useState("パスワード");

  return (
    <YStack paddingVertical="$4" gap="$6">
      <Breadcrumb
        pageTitle="入力チェックルール確認"
        description={"必須・文字数・数値・日付・メール・電話番号・郵便番号・パスワード等、汎用バリデーションルールを1つずつ確認できるサンプルです。"}
      />

      <YStack gap="$3">
        <H3>基本ルール</H3>
        <LayoutTabs
          tabLabel={["必須チェック", "文字種類", "文字数", "数値"]}
          content={[RequiredRules, CharacterTypeRules, LengthRules, NumberRules]}
          value={basicTab}
          onValueChange={setBasicTab}
        />
      </YStack>

      <YStack gap="$3">
        <H3>書式ルール</H3>
        <LayoutTabs
          tabLabel={["日付", "メールアドレス", "電話番号", "郵便番号"]}
          content={[DateRules, EmailRules, PhoneRules, PostalCodeRules]}
          value={formatTab}
          onValueChange={setFormatTab}
        />
      </YStack>

      <YStack gap="$3">
        <H3>応用ルール</H3>
        <LayoutTabs
          tabLabel={["パスワード", "チェックボックス", "セレクトボックス", "クロスフィールド"]}
          content={[PasswordRules, CheckboxRules, SelectRules, CrossFieldRules]}
          value={advancedTab}
          onValueChange={setAdvancedTab}
        />
      </YStack>
    </YStack>
  );
}
