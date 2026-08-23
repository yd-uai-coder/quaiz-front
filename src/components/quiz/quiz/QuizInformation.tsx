import Link from "next/link";
import {  YStack, XStack, Text, Circle, Label } from "tamagui";

export type Keyword = {
  keyword: string;
  keywordLink: string;
};

export type QuizInformationProps = {
  title: string;
  titleLink?: string;
  category: string;
  categoryLink: string;
  keywords?: Keyword[];
};

// クイズのタイトル・カテゴリー・キーワードをリンク付きで表示する
export function QuizInformation({
  title,
  titleLink="",
  category,
  categoryLink="",
  keywords=[]
}:QuizInformationProps){
  return(
    <YStack gap="$2" paddingVertical="$4" borderBottomWidth={2} borderColor="$neutral1">
        <XStack alignItems="center"> 
          <Circle size={16} backgroundColor="$neutral9" marginRight="$2"/>
          <Link href={titleLink}>
            <Text fontSize="$6">{title}</Text>
          </Link>
        </XStack>
        <XStack alignItems="center">
          <Label lineHeight="$4">カテゴリー：</Label>
          <Link href={categoryLink}>
            <Text verticalAlign="bottom">{category}</Text>
          </Link>
        </XStack>
        <XStack alignItems="center" flexWrap="wrap">
          <Label width={76} lineHeight="$4">キーワード：</Label>
          <XStack>
            {/* キーワードを区切り付きで一覧表示する */}
            {keywords.map(({ keyword, keywordLink }, index) => (
              <XStack key={keyword} alignItems="center">
                {/* 先頭以外は区切り文字を表示 */}
                {index > 0 && <Text marginHorizontal="$2">|</Text>}

                {/* リンクがあればリンク付きで表示 */}
                {keywordLink ? (
                  <Link href={keywordLink}>
                    <Text>{keyword}</Text>
                  </Link>
                ) : (
                  <Text>{keyword}</Text>
                )}
              </XStack>
            ))}
          </XStack>
        </XStack>
      </YStack>
  );
}