"use client";

import { Button, styled } from "tamagui";

// アプリ共通の配色を適用したボタン
export const StyledButton = styled(Button, {
  name: "StyledButton",
  theme: "green",
  backgroundColor: "$color9",
  color:"white",
  hoverStyle: { backgroundColor: "$color8" },
  pressStyle: { backgroundColor: "$color8" },
});
