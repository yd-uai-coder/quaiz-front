"use client";

import type { ReactElement } from "react";
import { cloneElement, useState } from "react";
import { Popover, Text } from "tamagui";
import { StyledButton } from "@/components/ui/primitives/StyledButton";

type EditableInputProps = {
  value?: string;
  onChangeText?: (text: string) => void;
  autoFocus?: boolean;
};

export type EditableTextFieldProps = {
  /** <Input>または<TextArea>を1つだけ渡す(1行/複数行を切り替えられる)。
   *  valueとdefaultValueはEditInPlaceField自身のpropで指定し、childrenには渡さないこと。 */
  children: ReactElement<EditableInputProps>;
  value?: string;
  defaultValue?: string;
  /** 「確定」ボタン押下時、またはクリックアウトサイド等で編集を終了した時に呼ばれる */
  onValueChange?: (value: string) => void;
  /** 値が空の場合に表示モードで示すプレースホルダー(既定空文字) */
  placeholder?: string;
  /** 確定ボタンのラベル(既定"確定") */
  confirmLabel?: string;
  width?: number | string;
};

// クリックして編集モードに切り替えられるインライン編集フィールド
export function EditableTextField({
  children,
  value,
  defaultValue,
  onValueChange,
  placeholder = "",
  confirmLabel = "確定",
  width,
}: EditableTextFieldProps) {
  const [innerValue, setInnerValue] = useState(defaultValue ?? "");
  const currentValue = value ?? innerValue;

  const [isEditing, setIsEditing] = useState(false);
  const [draftValue, setDraftValue] = useState(currentValue);

  // 現在値を下書きにコピーして編集モードへ入る
  function startEditing() {
    setDraftValue(currentValue);
    setIsEditing(true);
  }

  // 下書きの値を確定し編集モードを終える
  function commit() {
    setInnerValue(draftValue);
    onValueChange?.(draftValue);
    setIsEditing(false);
  }

  // 編集中でなければ表示用テキストのみ描画
  if (!isEditing) {
    return (
      <Text
        cursor="pointer"
        hoverStyle={{ backgroundColor: "$color3" }}
        paddingHorizontal="$2"
        paddingVertical="$1"
        borderRadius="$2"
        width={width}
        onPress={startEditing}
        color={currentValue ? undefined : "$color9"}
      >
        {currentValue || placeholder}
      </Text>
    );
  }

  const clonedChild = cloneElement(children, {
    value: draftValue,
    onChangeText: setDraftValue,
    autoFocus: true,
  });

  return (
    <Popover
      open={isEditing}
      onOpenChange={(open) => {
        // 外側クリック等で閉じたら下書きを確定
        if (!open) commit();
      }}
      placement="bottom-start"
    >
      <Popover.Trigger asChild>{clonedChild}</Popover.Trigger>
      <Popover.Content
        zIndex={400}
        padding="$2"
        gap="$2"
        borderWidth={1}
        borderColor="$borderColor"
        elevation="$4"
        disableFocusScope
        backgroundColor="$color2"
      >
        <StyledButton size="$2" onPress={commit}>
          {confirmLabel}
        </StyledButton>
      </Popover.Content>
    </Popover>
  );
}
