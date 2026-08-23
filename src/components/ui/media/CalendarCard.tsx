"use client";

import { useState } from "react";
import { Calendar, type CalendarSelection } from "@/components/ui/media/Calendar";
import { StyledButton } from "@/components/ui/primitives/StyledButton";
import { StyledCard } from "@/components/ui/primitives/StyledCard";

const INITIAL_SELECTION: CalendarSelection = { year: 2023, month: 8, day: 26 };

// 選択日をYYYY-MM-DD形式の文字列に変換する
function toDateString({ year, month, day }: CalendarSelection) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

// カレンダーと決定ボタンをまとめたカード
export function CalendarCard({ onConfirm }: { onConfirm?: (date: string) => void }) {
  const [selection, setSelection] = useState<CalendarSelection | undefined>(INITIAL_SELECTION);

  return (
    <StyledCard
      gap="$3"
      padding="$4"
      width={320}
      borderRadius="$6"
      theme="accent"
      backgroundColor="$color9">
      <Calendar
        initialYear={2023}
        initialMonth={8}
        initialSelectedDay={26}
        variant="onGradient"
        onSelectionChange={setSelection}
      />
      <StyledButton
        theme="accent"
        disabled={!selection}
        onPress={() => selection && onConfirm?.(toDateString(selection))}
      >
        Select Date
      </StyledButton>
    </StyledCard>
  );
}
