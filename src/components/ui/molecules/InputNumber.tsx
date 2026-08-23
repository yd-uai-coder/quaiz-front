"use client";

import InputSimpleText from "./InputSimpleText";
import type { InputSimpleTextProps } from "./InputSimpleText";

type InputNumberProps = InputSimpleTextProps & {
  min?: number;
  max?: number;
  step?: number;
};

// 数値入力用に既定値を設定したInputSimpleTextラッパー
export default function InputNumber({
  label = "数値",
  placeholder = "0",
  min,
  max,
  step,
  ...props
}: InputNumberProps) {
  return (
    <InputSimpleText
      label={label}
      placeholder={placeholder}
      type="number"
      inputMode="numeric"
      min={min}
      max={max}
      step={step}
      {...props}
    />
  );
}
