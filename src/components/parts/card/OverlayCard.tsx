"use client";

import { ArrowRight, Eye, MessageCircle } from "lucide-react";
import { Text, XStack, YStack } from "tamagui";

// 中央揃え、着色背景ブログカード。ビュー/コメント数は絶対位置指定を経由して
// 下部エッジにピン留めされています。
export function OverlayCard({
  category,
  title,
  description,
  views = "1.2K",
  comments = "6",
}: {
  category: string;
  title: string;
  description: string;
  views?: string;
  comments?: string;
}) {
  return (
    <YStack
      height="100%"
      backgroundColor="$color3"
      paddingHorizontal="$6"
      paddingTop="$8"
      paddingBottom="$10"
      borderRadius="$5"
      overflow="hidden"
      alignItems="center"
      position="relative"
    >
      <Text fontSize="$1" letterSpacing={1} fontWeight="600" color="$color10" marginBottom="$1" textTransform="uppercase">
        {category}
      </Text>
      <Text fontSize="$6" fontWeight="600" marginBottom="$2" textAlign="center">
        {title}
      </Text>
      <Text fontSize="$3" color="$color11" marginBottom="$3" textAlign="center">
        {description}
      </Text>
      <XStack alignItems="center" gap="$1">
        <Text color="$green10" fontWeight="600">
          Learn More
        </Text>
        <Text color="$green10">
          <ArrowRight size={14} />
        </Text>
      </XStack>
      <XStack position="absolute" bottom="$4" alignItems="center" justifyContent="center" gap="$3" width="100%">
        <XStack alignItems="center" gap="$1" paddingRight="$3" borderRightWidth={2} borderColor="$borderColor">
          <Text color="$color10">
            <Eye size={14} />
          </Text>
          <Text fontSize="$2" color="$color10">
            {views}
          </Text>
        </XStack>
        <XStack alignItems="center" gap="$1">
          <Text color="$color10">
            <MessageCircle size={14} />
          </Text>
          <Text fontSize="$2" color="$color10">
            {comments}
          </Text>
        </XStack>
      </XStack>
    </YStack>
  );
}
