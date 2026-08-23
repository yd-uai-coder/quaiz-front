"use client";

import type { ReactNode } from "react";
import { Image, XStack, YStack } from "tamagui";

export type HeroMode = "background" | "imageRight" | "imageLeft";
export type HeroOverlayColor = "white" | "black";

type HeroProps = {
  children: ReactNode;
  imageSrc: string;
  imageAlt?: string;
  /** 画像の使用パターン(既定"background") */
  mode?: HeroMode;
  /** コンポーネントの高さ(既定480) */
  height?: number | string;
  /** 網掛けの色(既定"black"、mode="background"では常に、imageRight/imageLeftではimageOverlay指定時のみ使用) */
  overlayColor?: HeroOverlayColor;
  /** 網掛けの強さ(0〜1、既定0.4) */
  overlayOpacity?: number;
  /** imageRight/imageLeftモード時、画像側に重ねる追加コンテンツ(任意) */
  imageOverlay?: ReactNode;
  /** 画像のobject-fit(既定"cover") */
  imageObjectFit?: React.CSSProperties["objectFit"];
};

// 画像と任意の網掛け・重ねコンテンツをまとめて表示する内部部品
function ImagePane({
  imageSrc,
  imageAlt,
  overlayColor,
  overlayOpacity,
  objectFit,
  content,
}: {
  imageSrc: string;
  imageAlt: string;
  overlayColor: HeroOverlayColor;
  overlayOpacity: number;
  objectFit: React.CSSProperties["objectFit"];
  content?: ReactNode;
}) {
  const rgb = overlayColor === "white" ? "255,255,255" : "0,0,0";
  return (
    <YStack position="relative" width="100%" height="100%" overflow="hidden">
      <Image
        src={imageSrc}
        alt={imageAlt}
        position="absolute"
        top={0}
        bottom={0}
        left={0}
        right={0}
        width="100%"
        height="100%"
        objectFit={objectFit}
      />
      {/* コンテンツがあれば網掛けと共に表示 */}
      {content ? (
        <>
          <YStack
            position="absolute"
            top={0}
            bottom={0}
            left={0}
            right={0}
            backgroundColor={`rgba(${rgb},${overlayOpacity})`}
            pointerEvents="none"
          />
          <YStack position="relative" zIndex={1} width="100%" height="100%" justifyContent="center" padding="$6">
            {content}
          </YStack>
        </>
      ) : null}
    </YStack>
  );
}

// 背景/左右分割の画像とコンテンツを組み合わせるヒーローセクション
export function Hero({
  children,
  imageSrc,
  imageAlt = "",
  mode = "background",
  height = 480,
  overlayColor = "black",
  overlayOpacity = 0.4,
  imageOverlay,
  imageObjectFit = "cover",
}: HeroProps) {
  // 背景モードなら画像1枚に重ねて表示
  if (mode === "background") {
    return (
      <YStack width="100%" height={height} borderTopWidth={1} borderBottomWidth={1} borderColor="$borderColor">
        <ImagePane
          imageSrc={imageSrc}
          imageAlt={imageAlt}
          overlayColor={overlayColor}
          overlayOpacity={overlayOpacity}
          objectFit={imageObjectFit}
          content={children}
        />
      </YStack>
    );
  }

  return (
    <XStack
      width="100%"
      flexDirection="column"
      $md={{ flexDirection: mode === "imageLeft" ? "row-reverse" : "row", height }}
      overflow="hidden"
      borderTopWidth={1}
      borderBottomWidth={1}
      borderColor="$borderColor"
    >
      <YStack width="100%" padding="$6" justifyContent="center" $md={{ flex: 1, width: 0 }}>
        {children}
      </YStack>
      <YStack width="100%" height={280} $md={{ flex: 1, width: 0, height: "100%" }}>
        <ImagePane
          imageSrc={imageSrc}
          imageAlt={imageAlt}
          overlayColor={overlayColor}
          overlayOpacity={overlayOpacity}
          objectFit={imageObjectFit}
          content={imageOverlay}
        />
      </YStack>
    </XStack>
  );
}
