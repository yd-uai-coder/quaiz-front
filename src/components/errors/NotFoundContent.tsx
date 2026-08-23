"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { H1, Text, YStack } from "tamagui";
import { useInterval } from "@/lib/hooks/useInterval";

const REDIRECT_SECONDS = 4;

// 404ページ本文。カウントダウン後にトップページへ自動遷移する
export function NotFoundContent() {
  const router = useRouter();
  const [count, setCount] = useState(REDIRECT_SECONDS);

  // 1秒ごとに残り秒数を減らす
  useInterval(() => {
    setCount((prev) => Math.max(prev - 1, 0));
  }, count > 0 ? 1000 : null);

  useEffect(() => {
    // カウント0になったらトップへ遷移
    if (count === 0) {
      router.push("/");
    }
  }, [count, router]);

  return (
    <YStack gap="$6" paddingVertical="$6">
      <H1>指定のページは存在しません</H1>
      <Text fontSize="$7">
        トップページへリダイレクトします。
      </Text>
      <Text fontSize="$5" color="$color9">
        リダイレクトまで{count}秒
      </Text>
    </YStack>
  );
}
