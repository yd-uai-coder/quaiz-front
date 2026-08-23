"use client";

import { Text, XStack, YStack } from "tamagui";
import { useCategories } from "@/features/quiz/hooks/useCategories";
import { useKeywords } from "@/features/quiz/hooks/useKeywords";
import { useDifficultyLevels } from "@/features/quiz/hooks/useDifficultyLevels";
import { useQuizzes } from "@/features/quiz/hooks/useQuizzes";
import { useQuiz } from "@/features/quiz/hooks/useQuiz";
import { useUserProfile } from "@/features/auth/hooks/useUserProfile";
import { useUserSummary } from "@/features/auth/hooks/useUserSummary";
import type { AsyncStatus } from "@/lib/api/types";

const STATUS_LABEL: Record<AsyncStatus, string> = {
  idle: "未取得",
  loading: "取得中...",
  success: "取得成功",
  error: "エラー",
};

const STATUS_COLOR: Record<AsyncStatus, string> = {
  idle: "$color9",
  loading: "$blue9",
  success: "$green9",
  error: "$red9",
};

// 取得状態(status/error)に応じて実データ表示を切り替える共通枠
function ApiSection({
  title,
  status,
  error,
  children,
}: {
  title: string;
  status: AsyncStatus;
  error: string | null;
  children: React.ReactNode;
}) {
  return (
    <YStack gap="$2" padding="$4" borderWidth={1} borderColor="$borderColor" borderRadius="$4">
      <XStack alignItems="center" justifyContent="space-between">
        <Text fontSize="$5" fontWeight="700">
          {title}
        </Text>
        <Text fontSize="$2" fontWeight="700" color={STATUS_COLOR[status]}>
          {STATUS_LABEL[status]}
        </Text>
      </XStack>
      {/* エラー時のみメッセージ表示 */}
      {error ? <Text color="$red9">{error}</Text> : null}
      {/* 取得成功時のみ本体を表示 */}
      {status === "success" ? children : null}
    </YStack>
  );
}

// 各APIフックの動作確認用に取得結果を一覧表示する開発用ページ
export function ApiSampleViewer() {
  const { categories, status: categoriesStatus, error: categoriesError } = useCategories();
  const { keywords, status: keywordsStatus, error: keywordsError } = useKeywords();
  const {
    difficultyLevels,
    status: difficultyLevelsStatus,
    error: difficultyLevelsError,
  } = useDifficultyLevels();
  const {
    quizzes,
    total: quizzesTotal,
    status: quizzesStatus,
    error: quizzesError,
  } = useQuizzes();
  const firstQuizId = quizzes[0]?.id ?? "";
  const { quiz, status: quizStatus, error: quizError } = useQuiz(firstQuizId);
  const { profile, status: profileStatus, error: profileError } = useUserProfile();
  const { summary, status: summaryStatus, error: summaryError } = useUserSummary();

  return (
    <YStack gap="$4" width="100%">
      <ApiSection title="カテゴリ一覧" status={categoriesStatus} error={categoriesError}>
        <XStack flexWrap="wrap" gap="$2">
          {/* カテゴリ一覧を列挙 */}
          {categories.map((category) => (
            <Text
              key={category.id}
              paddingHorizontal="$3"
              paddingVertical="$1"
              backgroundColor="$color3"
              borderRadius="$10"
            >
              {category.name}
            </Text>
          ))}
        </XStack>
      </ApiSection>

      <ApiSection title="キーワード一覧" status={keywordsStatus} error={keywordsError}>
        <XStack flexWrap="wrap" gap="$2">
          {/* キーワード一覧を列挙 */}
          {keywords.map((keyword) => (
            <Text
              key={keyword.id}
              paddingHorizontal="$3"
              paddingVertical="$1"
              backgroundColor="$color3"
              borderRadius="$10"
            >
              {keyword.keyword}
            </Text>
          ))}
        </XStack>
      </ApiSection>

      <ApiSection title="難易度一覧" status={difficultyLevelsStatus} error={difficultyLevelsError}>
        <YStack gap="$2">
          {/* 難易度一覧を列挙 */}
          {difficultyLevels.map((level) => (
            <YStack key={level.id}>
              <Text fontWeight="700">
                Lv.{level.level} {level.name}
              </Text>
              <Text fontSize="$2" color="$color11">
                {level.description}
              </Text>
            </YStack>
          ))}
        </YStack>
      </ApiSection>

      <ApiSection
        title={`クイズ一覧(全${quizzesTotal}件)`}
        status={quizzesStatus}
        error={quizzesError}
      >
        <YStack gap="$3">
          {/* クイズ一覧を列挙 */}
          {quizzes.map((item) => (
            <YStack key={item.id}>
              <Text fontWeight="700">{item.title}</Text>
              <Text fontSize="$2" color="$color11">
                {item.category.name} / {item.difficulty_level.name} /{" "}
                {item.keywords.map((k) => k.keyword).join(", ")}
              </Text>
            </YStack>
          ))}
        </YStack>
      </ApiSection>

      <ApiSection title="クイズ詳細(先頭の1件)" status={quizStatus} error={quizError}>
        {/* クイズ取得済みの場合のみ詳細を表示 */}
        {quiz ? (
          <YStack gap="$2">
            <Text fontWeight="700">{quiz.title}</Text>
            <Text>{quiz.question}</Text>
            <YStack gap="$1">
              {/* 選択肢一覧を列挙 */}
              {quiz.options.map((option) => (
                <Text key={option.id}>
                  {option.is_correct ? "✓ " : "・"}
                  {option.content}
                </Text>
              ))}
            </YStack>
            <Text fontSize="$2" color="$color11">
              {quiz.commentary}
            </Text>
          </YStack>
        ) : null}
      </ApiSection>

      <ApiSection title="ユーザープロフィール" status={profileStatus} error={profileError}>
        {/* プロフィール取得済みの場合のみ表示 */}
        {profile ? (
          <Text>
            {profile.display_name ?? profile.email}({profile.role})
          </Text>
        ) : null}
      </ApiSection>

      <ApiSection title="ユーザー集計" status={summaryStatus} error={summaryError}>
        {/* 集計取得済みの場合のみ表示 */}
        {summary ? (
          <Text>
            挑戦数: {summary.challenged_count} / 正解数: {summary.corrected_count}
          </Text>
        ) : null}
      </ApiSection>
    </YStack>
  );
}
