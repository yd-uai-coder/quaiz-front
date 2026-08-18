"use client";

import { useId, useState } from "react";
import { Search, X } from "lucide-react";
import type { InputProps, SizeTokens } from "tamagui";
import { Button, Input, Label, Theme, XStack } from "tamagui";
import { STATUS_THEME } from "../formStatus";
import type { FormStatus } from "../formStatus";

type InputSearchProps = InputProps & {
  label?: string;
  labelWidth?: number | SizeTokens;
  status?: FormStatus;
  width?: number | SizeTokens;
};

export default function InputSearch({
  label = "検索",
  labelWidth,
  placeholder = "検索",
  status = "default",
  size,
  id,
  value,
  defaultValue,
  onChangeText,
  width = 300,
  ...inputProps
}: InputSearchProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const isDisabled = status === "disabled";

  // Uncontrolled fallback so the clear button knows whether there's text to
  // clear even when the caller doesn't pass its own `value`/`onChangeText`
  // (matches InputSimpleText's default of being usable with zero props).
  const [innerValue, setInnerValue] = useState(defaultValue ?? "");
  const currentValue = value ?? innerValue;

  const handleChangeText = (text: string) => {
    setInnerValue(text);
    onChangeText?.(text);
  };

  return (
    <Theme name={STATUS_THEME[status]}>
      <XStack
        width={width}
        flexDirection="column"
        alignItems="flex-start"
        gap="$1"
        marginBottom="$6"
        $md={{ flexDirection: "row", alignItems: "center", gap: "$4" }}
      >
        <Label size={size} htmlFor={inputId} flexShrink={0} $md={{ width: labelWidth }}>
          {label}
        </Label>
        <XStack
          alignItems="center"
          position="relative"
          alignSelf="stretch"
          $md={{ alignSelf: "auto", flex: 1 }}
        >
          <XStack position="absolute" left="$2" zIndex={1} pointerEvents="none">
            <Search size={16} />
          </XStack>
          <Input
            id={inputId}
            size={size}
            flex={1}
            type="search"
            paddingLeft="$7"
            paddingRight={currentValue ? "$7" : undefined}
            placeholder={placeholder}
            disabled={isDisabled}
            value={currentValue}
            onChangeText={handleChangeText}
            borderColor="$color7"
            {...inputProps}
          />
          {currentValue ? (
            <XStack position="absolute" right="$2" zIndex={1}>
              <Button
                circular
                size={size ?? "$2"}
                disabled={isDisabled}
                aria-label="検索文字列をクリア"
                icon={<X size={14} />}
                onPress={() => handleChangeText("")}
              />
            </XStack>
          ) : null}
        </XStack>
      </XStack>
    </Theme>
  );
}
