"use client";

import { Button, Text, XStack, YStack } from "tamagui";
import { Breadcrumb } from "@/components/ui/primitives/Breadcrumb";
import { StyledButton } from "@/components/ui/primitives/StyledButton";
import { StyledCard } from "@/components/ui/primitives/StyledCard";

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

const COLORS=[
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
          <StyledCard padding={0} gap={0} backgroundColor={themeName}>
            <Text>
                {themeName}
            </Text>
          </StyledCard>

        {COLORS.map((color)=>(
          <StyledCard key={color} padding={0} gap={0} theme={themeName} backgroundColor={color}>
            <Text>
                {themeName}+{color}
            </Text>
          </StyledCard>

        ))}

        </YStack>
      ))}
    </YStack>
  );
}
