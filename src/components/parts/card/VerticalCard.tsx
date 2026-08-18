"use client";

import { ArrowRight, Eye, MessageCircle } from "lucide-react";
import { Image, Text, XStack, YStack } from "tamagui";

// 枠線付きブログカード：上部に画像、下部にカテゴリ/タイトル/要約。
// ビュー/コメント数は`marginLeft="auto"`で右側にピン留めされています。
export function VerticalCard({
  imageSrc,
  imageAlt = "blog",
  category,
  title,
  description,
  views = "1.2K",
  comments = "6",
}: {
  imageSrc: string;
  imageAlt?: string;
  category: string;
  title: string;
  description: string;
  views?: string;
  comments?: string;
}) {
  return (
    <YStack height="100%" borderWidth={2} borderColor="$borderColor" borderRadius="$5" overflow="hidden">
      <YStack height={192} backgroundColor="$color3">
        <Image src={imageSrc} alt={imageAlt} width="100%" height="100%" objectFit="cover" />
      </YStack>
      <YStack padding="$5">
        <Text fontSize="$1" letterSpacing={1} fontWeight="600" color="$color10" marginBottom="$1" textTransform="uppercase">
          {category}
        </Text>
        <Text fontSize="$5" fontWeight="600" marginBottom="$2">
          {title}
        </Text>
        <Text fontSize="$3" color="$color11" marginBottom="$3">
          {description}
        </Text>
        <XStack alignItems="center" flexWrap="wrap" gap="$3">
          <XStack alignItems="center" gap="$1">
            <Text color="$green10" fontWeight="600">
              Learn More
            </Text>
            <Text color="$green10">
              <ArrowRight size={14} />
            </Text>
          </XStack>
          <XStack alignItems="center" gap="$1" paddingRight="$3" borderRightWidth={2} borderColor="$borderColor" marginLeft="auto">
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
    </YStack>
  );
}
