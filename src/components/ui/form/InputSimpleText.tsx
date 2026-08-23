"use client";

import { forwardRef, useId } from "react";
import type { SizeTokens, TamaguiElement } from "tamagui";
import { Label, Text, Theme, XStack, YStack } from "tamagui";
import { StyledInput, type StyledInputProps } from "@/components/ui/primitives/StyledInput";
import { STATUS_THEME } from "./formStatus";
import type { FormStatus } from "./formStatus";

export type InputSimpleTextProps = StyledInputProps & {
  errorMessage?: string;
  label?: string;
  labelWidth?: number | SizeTokens;
  status?: FormStatus;
  marginBottom?: number | SizeTokens;
};

// ラベル・エラーメッセージ付きの基本的な1行テキスト入力欄を表示する
const InputSimpleText = forwardRef<TamaguiElement, InputSimpleTextProps>(function InputSimpleText(
  {
    errorMessage,
    label = "ラベル名",
    labelWidth,
    placeholder = "プレースホルダ",
    status = "default",
    size,
    id,
    width = 300,
    marginBottom = "$3",
    ...inputProps
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const effectiveStatus = errorMessage ? "error" : status;

  return (
    <Theme name={STATUS_THEME[effectiveStatus]}>
      <YStack width={width} marginBottom={marginBottom}>
        <XStack
          flexDirection="column"
          alignItems="flex-start"
          gap="0"
          $md={{ flexDirection: "row", alignItems: "center", gap: "$4" }}
        >
          <Label size={size} htmlFor={inputId} flexShrink={0} $md={{ width: labelWidth }}>
            {label}
          </Label>
          <StyledInput
            ref={ref}
            id={inputId}
            size={size}
            alignSelf="stretch"
            $md={{ alignSelf: "auto", flex: 1 }}
            placeholder={placeholder}
            disabled={status === "disabled"}
            {...inputProps}
          />
        </XStack>
        {errorMessage ? (
          <Text color="$color9" fontSize="$2" marginTop="$1" $md={{ marginLeft: labelWidth }}>
            {errorMessage}
          </Text>
        ) : null}
      </YStack>
    </Theme>
  );
});

export default InputSimpleText;
