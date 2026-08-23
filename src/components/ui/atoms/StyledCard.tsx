"use client";

import { Card, styled, type GetProps } from "tamagui";

// アプリ共通のpadding・配色を適用したカード
export const StyledCard = styled(Card, {
  name: "StyledCard",
  padding: "$4",
  gap: "$4",
  backgroundColor:"$gray1",
  boxShadow:"$cardShadow"
});

export type StyledCardProps = GetProps<typeof StyledCard>;
