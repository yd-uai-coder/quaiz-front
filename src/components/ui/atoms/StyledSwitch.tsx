"use client";

import { Switch, styled, type GetProps } from "tamagui";

// アプリ共通の配色を適用したスイッチ
export const StyledSwitch = styled(Switch, {
  name: "StyledSwitch",
  theme: "green",
  size: "$4",
  activeStyle: { backgroundColor: "$color9" },
});

export type StyledSwitchProps = GetProps<typeof StyledSwitch>;
