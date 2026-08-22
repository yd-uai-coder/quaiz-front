"use client";

import { H1, type GetProps } from "tamagui";

export type StyledHeaderProps = Omit<GetProps<typeof H1>, "children"> & {
  label: string;
};

export function StyledHeader({
  label,
  color = "$red9",
  fontSize,
  textAlign = "center",
  className = "appBackground",
  padding = "$4",
  borderColor = "$gray5",
  borderWidth = 1,
  borderRadius = "$5",
  ...props
}: StyledHeaderProps) {
  return (
    <H1
      color={color}
      fontSize={fontSize}
      textAlign={textAlign}
      className={className}
      padding={padding}
      borderColor={borderColor}
      borderWidth={borderWidth}
      borderRadius={borderRadius}
      margin="$2"
      {...props}
    >
      {label}
    </H1>
  );
}
