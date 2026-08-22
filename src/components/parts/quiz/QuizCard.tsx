"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { H2, Paragraph, YStack, type ButtonProps } from "tamagui";
import { ButtonWithDialog } from "@/components/parts/dialog/ButtonWithDialog";
import { DialogContentAnswer } from "@/components/parts/dialog/DialogContentAnswer";
import { FavoriteConfirmDialog } from "@/components/parts/dialog/FavoriteConfirmDialog";
import { LoginRequiredDialog } from "@/components/parts/auth/LoginRequiredDialog";
import { ApiError } from "@/lib/api/client";
import { fetchSubmitAttempt } from "@/lib/api/endpoints";
import type { QuizAttemptResult, QuizOptionRead } from "@/lib/api/types";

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

// 選択肢ごとに1つの独立したダイアログを持つため、ダイアログ開時に発火する
// 回答記録POSTの完了を「お気に入り」POSTが待つためのrefも選択肢ごとに必要。
// .map()の中で直接フックは使えないため、選択肢1つ分をこの専用コンポーネントに切り出す。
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

  // 回答記録は`/quiz/[id]`のような未ログインでも閲覧できるページからも呼ばれるため、
  // (protected)配下のRequireAuthに頼れない。401(セッション切れ・トークン無効)の場合は
  // ここで直接、未認証でページへ到達した時と同じLoginRequiredDialogを出す
  // (apiFetch側でも同時にログアウト処理が走るため、(protected)配下のページでは
  // RequireAuthのガードも連動して表示される)。
  function handleAttemptError(error: unknown) {
    if (error instanceof ApiError && error.status === 401) {
      setSessionExpiredOpen(true);
    }
  }

  function handleOpenChange(open: boolean) {
    if (!open) return;
    // ダイアログの展開と同時に正誤を記録する。favoriteは渡さない(バックエンドにNoneとして
    // 受け取らせ、既存のis_favoriteを変更しない)。
    attemptPromiseRef.current = fetchSubmitAttempt(quizId, { corrected: option.is_correct }).catch((e) => {
      // fire-and-forget。失敗してもお気に入りPOSTの足止めはしない(下のawaitで吸収する)。
      handleAttemptError(e);
    });
  }

  async function handleFavorite() {
    // 解答ダイアログはこの直後Dialog.Closeで閉じるので、その受け渡し先として
    // 確認ダイアログをすぐ開く(レスポンスを待たない、既存のfire-and-forget方針のまま)。
    setFavoriteConfirmOpen(true);
    // ダイアログ開時のPOSTが先に完了するまで待ってから送ることで、バックエンドへの
    // 同時多重送信を避ける(逆直列化)。失敗していても後続のお気に入りPOSTは試みる。
    try {
      await attemptPromiseRef.current;
    } catch {
      // 上のcatchで既に握り潰されているため通常到達しないが、念のため。
    }
    fetchSubmitAttempt(quizId, { corrected: option.is_correct, favorite: true }).catch((e) => {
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

export function QuizCard({ quizId, question, commentary, options, difficultyLevelName }: QuizCardProps) {
  // クリックした選択肢自身のcontentをそのまま「正解」として表示してはいけない
  // (不正解の選択肢をクリックした場合、その選択肢の内容が正解として見えてしまう)。
  // 正解は常にis_correctを持つ選択肢の内容を探して表示する。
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
