"use client";

import { Button, Text, XStack, YStack, Card } from "tamagui";
import { Breadcrumb } from "@/components/parts/breadcrumb/Breadcrumb";
import { StyledButton } from "@/components/parts/styled/StyledButton";

// テーマカラーの編集方法(tamagui.config.ts):
// - blue/green/accentは既にパステル調に上書き済み。createV5Theme呼び出しの
//   childrenThemes(blue/green)・accentオプションに渡す { light, dark } を
//   pastelLight/pastelDark(彩度・明度を調整する関数)経由で作り直せば色味を変えられる。
// - 上記以外(gray/red/yellow/pink/purple/teal/neutral)は@tamagui/configの
//   defaultChildrenThemesそのまま(未調整)。個別に色味を変えたい場合は、
//   @tamagui/colorsから元のRadixカラー(例: red/redDark)をimportし、blue/greenと
//   同じパターンでchildrenThemesに `themeName: { light: ..., dark: ... }` を追加する。
// - 各テーマ内の段階(1〜12)を個別に参照したい場合は$color1〜$color12トークンを使う
//   (下のVIVIDS配列・カード一覧が実例)。
const SIZES = ["$1", "$2", "$3", "$4", "$5", "$6", "$7", "$8", "$9", "$10"] as const;
const THEMES = [
  "gray",
  "blue",
  "red",
  "yellow",
  "green",
  "orange",
  "pink",
  "purple",
  "teal",
  "neutral",
  "accent",  
] as const;

const VIVIDS=[
  "$color1",
  "$color2",
  "$color3",
  "$color4",
  "$color5",
  "$color6",
  "$color7",
  "$color8",
  "$color9",
  "$color10",
] as const;

export default function SizeColorSamplePage() {
  return (
    <YStack paddingVertical="$4" gap="$6">
      <Breadcrumb
        pageTitle="サイズトークン・カラーパレット確認"
        description="Buttonコンポーネントでサイズトークン($1〜$10)ごとの文字サイズと、全カラーテーマの配色を確認できるページです。"
      />

      {THEMES.map((themeName) => (
        <YStack key={themeName} gap="$2">
          <Text fontSize="$4" fontWeight="600">
            {themeName}
          </Text>
          <XStack flexWrap="wrap" gap="$3" alignItems="flex-end">
            {SIZES.map((size) => (
              <YStack key={size}>
                <Text>Button</Text>
                <Button  theme={themeName} backgroundColor="$color7" size={size}>
                  {size}
                </Button>
                <Text>StyledButton</Text>
                <StyledButton theme={themeName} size={size}>
                  {size}
                </StyledButton>
              </YStack>
            ))}
          </XStack>
          <Card backgroundColor={themeName}>
            <Text>
                {themeName}
            </Text>
          </Card>

        {VIVIDS.map((vivid)=>(
          <Card key={vivid} theme={themeName} backgroundColor={vivid}>
            <Text>
                {themeName}+{vivid}
            </Text>
          </Card>

        ))}  

        </YStack>
      ))}
    </YStack>
  );
}
