"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Text, XStack, YStack,H1 } from "tamagui";
import { MENU_TREE } from "@/lib/menu-tree";

// ページタイトルとパンくずリスト・説明文を表示するページヘッダー
export function Breadcrumb({ pageTitle, description }: { pageTitle: string; description?: string }) {
  const pathname = usePathname();
  // 現在パスが属するメニューグループを検索する
  const currentGroup = MENU_TREE.find((group) =>
    group.children.some((leaf) => leaf.href === pathname),
  );

  return (
    <YStack gap="$2" marginBottom="$5">
      <XStack flexWrap="wrap" alignItems="center" justifyContent="space-between" gap="$3">
        <H1 fontSize="$7" fontWeight="700">
          {pageTitle}
        </H1>
        <XStack alignItems="center" flexWrap="wrap" gap="$1.5">
          <Text fontSize="$2" color="$color11">
            <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              Home
              <ChevronRight size={14} />
            </Link>
          </Text>
          {/* 所属グループが見つかった場合のみ表示 */}
          {currentGroup ? (
            <XStack alignItems="center" gap={4}>
              <Text fontSize="$2" color="$color11">
                {currentGroup.label}
              </Text>
              <ChevronRight size={14} />
            </XStack>
          ) : null}
          <Text fontSize="$3">{pageTitle}</Text>
        </XStack>
      </XStack>
      {/* 説明文が指定された場合のみ表示 */}
      {description ? (
        <Text fontSize="$4" color="$color11">
          {description}
        </Text>
      ) : null}
    </YStack>
  );
}
