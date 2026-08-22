"use client";

import { useState } from "react";
import { z } from "zod";
import { YStack } from "tamagui";
import InputSimpleText from "@/components/parts/form/input/InputSimpleText";
import { InputSuggest } from "@/components/parts/form/input/InputSuggest";
import  TokenInput  from "@/components/parts/form/TokenInput";

import { applyRules, maxLength } from "@/lib/schemas/validation-rules";

const KEYWORD_MAX_LENGTH = 10;
const keywordSchema = applyRules(
  z.string(),
  maxLength("キーワード", KEYWORD_MAX_LENGTH),
);

function validateKeyword(value: string): string | undefined {
  const result = keywordSchema.safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}

const KEYWORDS_MAX_COUNT = 3;

export type QuizGenerateSuggestProps = {
  suggestions: string[];
  value: string[];
  onChange: (tokens: string[]) => void;
};

export function QuizGenerateSuggest({ suggestions, value, onChange }: QuizGenerateSuggestProps) {
  const [simpleValue, setSimpleValue] = useState("");
  const [simpleTouched, setSimpleTouched] = useState(false);

  const simpleError = simpleTouched ? validateKeyword(simpleValue) : undefined;

  return (
    <YStack gap="$6">
      <TokenInput value={value} onChange={onChange} maxTokens={KEYWORDS_MAX_COUNT} maxLength={KEYWORD_MAX_LENGTH}>
        <InputSuggest suggestions={suggestions} onValueChange={setSimpleValue}>
          <InputSimpleText
            label="キーワード"
            placeholder="例: ラーメン"
            labelWidth={60}
            onBlur={() => setSimpleTouched(true)}
            errorMessage={simpleError}
            marginBottom={0}
          />
        </InputSuggest>
      </TokenInput>
    </YStack>
  );
}
