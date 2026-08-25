"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { H2, Paragraph, YStack, type ButtonProps } from "tamagui";
import { ButtonWithDialog } from "@/components/ui/layout-blocks/ButtonWithDialog";
import { DialogContentAnswer } from "@/features/quiz/components/DialogContentAnswer";
import { FavoriteConfirmDialog } from "@/features/quiz/components/FavoriteConfirmDialog";
import { LoginRequiredDialog } from "@/features/auth/components/LoginRequiredDialog";
import { ApiError } from "@/lib/api/client";
import { fetchSubmitAttempt } from "@/features/quiz/api/quizzes";
import type { QuizAttemptResult, QuizOptionRead } from "@/features/quiz/api/types";
import { useAuthStore } from "@/features/auth/stores/auth-store";
import { useQuizStore } from "@/features/quiz/stores/quiz-store";
import { useUserStore } from "@/features/auth/stores/user-store";

// 回答送信成功時、マイページ(成績/お気に入り/間違えた問題/カテゴリ分布)が古いまま
// にならないよう関連キャッシュを無効化する。コンポーネントはこれらのストアをフックとして
// 使っていないため、getState()経由で直接呼ぶ。
function invalidateAfterAnswer() {
  useQuizStore.getState().invalidateAfterAnswer();
  useUserStore.getState().invalidateSummary();
}

export type QuizCardProps = {
  quizId: string;
  question: string;
  commentary: string;
  /** 呼び出し側で既にシャッフル済みの配列を渡す想定 */
  options: QuizOptionRead[];
  difficultyLevelName?: string;
};

const OPTION_THEMES = ["blue", "green", "orange", "red"] as const;

type OptionAnswerButtonProps = {
  quizId: string;
  option: QuizOptionRead;
  answer: string;
  commentary: string;
  difficultyLevelName?: string;
  buttonLabel: string;
  theme: ButtonProps["theme"];
};

// 選択肢1つ分のボタンと回答結果ダイアログをまとめて扱うコンポーネント
function OptionAnswerButton({
  quizId,
  option,
  answer,
  commentary,
  difficultyLevelName,
  buttonLabel,
  theme,
}: OptionAnswerButtonProps) {
  const attemptPromiseRef = useRef<Promise<QuizAttemptResult | void> | null>(null);
  const [favoriteConfirmOpen, setFavoriteConfirmOpen] = useState(false);
  const [sessionExpiredOpen, setSessionExpiredOpen] = useState(false);
  const pathname = usePathname();
  const accessToken = useAuthStore((s) => s.accessToken);

  // 401エラー時のみログイン必須ダイアログを開く
  function handleAttemptError(error: unknown) {
    // セッション切れ(401)かどうかを判定
    if (error instanceof ApiError && error.status === 401) {
      setSessionExpiredOpen(true);
    }
  }

  // ダイアログ表示と同時に正誤を記録する
  function handleOpenChange(open: boolean) {
    // 開いた時のみ処理する
    if (!open) return;
    // 未認証なら送信しない
    if (!accessToken) return;
    attemptPromiseRef.current = fetchSubmitAttempt(quizId, { corrected: option.is_correct })
      .then((result) => {
        invalidateAfterAnswer();
        return result;
      })
      .catch((e) => {
        // fire-and-forget。失敗してもお気に入りPOSTの足止めはしない(下のawaitで吸収する)。
        handleAttemptError(e);
      });
  }

  // お気に入り登録の確認ダイアログを開きAPIへ送信する
  async function handleFavorite() {
    setFavoriteConfirmOpen(true);
    try {
      await attemptPromiseRef.current;
    } catch {
      // 上のcatchで既に握り潰されているため通常到達しないが、念のため。
    }
    fetchSubmitAttempt(quizId, { corrected: option.is_correct, favorite: true })
      .then(() => {
        invalidateAfterAnswer();
      })
      .catch((e) => {
        // fire-and-forget。
        handleAttemptError(e);
      });
  }

  return (
    <>
      <ButtonWithDialog
        buttonLabel={buttonLabel}
        justifyContent="flex-start"
        marginTop="$2"
        theme={theme}
        size="$6"
        // size="$6"は固定heightを生成するため、折り返した複数行テキストがクリップされないよう解除する
        height="auto"
        minHeight="$4"
        onOpenChange={handleOpenChange}
      >
        <DialogContentAnswer
          is_correct={option.is_correct}
          answer={answer}
          commentary={commentary}
          difficultyLevelName={difficultyLevelName}
          onFavorite={handleFavorite}
          isAuthenticated={!!accessToken}
          redirectTo={pathname}
        />
      </ButtonWithDialog>
      <FavoriteConfirmDialog open={favoriteConfirmOpen} onOpenChange={setFavoriteConfirmOpen} />
      <LoginRequiredDialog
        open={sessionExpiredOpen}
        onClose={() => setSessionExpiredOpen(false)}
        redirectTo={pathname}
        closeBehavior="stay"
      />
    </>
  );
}

// 問題文と選択肢ボタン一覧を表示するクイズカード
export function QuizCard({ quizId, question, commentary, options, difficultyLevelName }: QuizCardProps) {
  // 正解の選択肢を探す
  const correctOption = options.find((option) => option.is_correct);

  return(
    <>
      <YStack gap="$2">
        <H2 color="$blue10" >【問題】</H2>
        <Paragraph color="$color11">
          {question}
        </Paragraph>
      </YStack>
      <YStack gap="$2">
        <H2 color="$neutral10" >【選択肢】</H2>
        {/* 選択肢ごとにボタンを描画する */}
        {options.map((option, index) => (
          <OptionAnswerButton
            key={option.id}
            quizId={quizId}
            option={option}
            answer={correctOption?.content ?? ""}
            commentary={commentary}
            difficultyLevelName={difficultyLevelName}
            buttonLabel={`${index + 1}：${option.content}`}
            theme={OPTION_THEMES[index % OPTION_THEMES.length]}
          />
        ))}
      </YStack>
    </>
  );
}
