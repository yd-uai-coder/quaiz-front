"use client";

import type { ReactNode } from "react";
import { Fragment, memo } from "react";
import type { ListItemExtraProps, SizeTokens } from "tamagui";
import { ListItem, ScrollView, Text, XStack, YStack } from "tamagui";

export type LayoutListItemConfig<T> = {
  title: (row: T) => ReactNode;
  subTitle?: (row: T) => ReactNode;
  icon?: (row: T) => ListItemExtraProps["icon"];
  iconAfter?: (row: T) => ListItemExtraProps["icon"];
};

export type LayoutListProps<T> = {
  data: T[];
  itemConfig: LayoutListItemConfig<T>;
  /** 空配列時に表示するプレースホルダー(既定"-") */
  emptyPlaceholder?: ReactNode;
  /** 指定時、リスト本体をこの高さで縦スクロール領域にする(LayoutTableのbodyMaxHeightと同じ意図) */
  bodyMaxHeight?: number | SizeTokens;
  /** 指定時、行がクリック可能になる */
  onItemClick?: (row: T, index: number) => void;
  /** 指定時、リスト全体の幅をこの値で頭打ちにし、水平中央寄せする */
  maxWidth?: number | SizeTokens;
  /** 行の背景色(ゼブラ模様の基準色。既定"white") */
  backgroundColor?: string;
  /** 指定時、各行の右端にこの関数の戻り値(メニューボタン等)を配置する */
  rowMenu?: (row: T, index: number) => ReactNode;
  /**
   * 行のReact keyを算出する関数。既定はindex(現状維持・後方互換)。
   * dataから行が削除される可能性がある(例: 削除機能付きの一覧)呼び出し元は、
   * 安定した識別子(例: row.id)を返すよう必ず指定すること。indexのままだと、
   * 削除後にReactが「該当行が消えた」ではなく「該当indexの中身が変わった」と
   * 誤認識し、その行が持つダイアログ等のコンポーネントが正しくアンマウントされない
   * (モーダルの後片付けが行われずページ全体の操作が効かなくなる等の不具合の原因になる)。
   */
  getRowKey?: (row: T, index: number) => string | number;
};

// tamaguiのListItemはtitle/subTitleに文字列を渡すと内部で自動的にellipsis(1行省略)表示に
// なるため、可変長のタイトルやキーワード列挙をそのまま渡すとモバイル幅で内容が欠けてしまう。
// 文字列の場合のみ、折り返しを許可したTextで包んでから渡す(ReactNode(非文字列)の場合は
// 呼び出し元が見た目を完全に制御できるようそのまま素通しする)。
function wrapListText(value: ReactNode, variant: "title" | "subTitle") {
  if (typeof value !== "string") return value;
  return variant === "title" ? (
    <Text fontWeight="700" whiteSpace="normal">
      {value}
    </Text>
  ) : (
    <Text color="$color10" fontSize="$3" whiteSpace="normal">
      {value}
    </Text>
  );
}

function LayoutListImpl<T>({
  data,
  itemConfig,
  emptyPlaceholder = "-",
  bodyMaxHeight,
  onItemClick,
  maxWidth,
  backgroundColor = "white",
  rowMenu,
  getRowKey,
}: LayoutListProps<T>) {
  const items =
    data.length > 0 ? (
      data.map((row, index) => {
        const key = getRowKey ? getRowKey(row, index) : index;
        const rowBackgroundColor = index % 2 === 0 ? backgroundColor : "$green1";
        const listItem = (
          <ListItem
            title={wrapListText(itemConfig.title(row), "title")}
            subTitle={itemConfig.subTitle ? wrapListText(itemConfig.subTitle(row), "subTitle") : undefined}
            icon={itemConfig.icon?.(row)}
            iconAfter={itemConfig.iconAfter?.(row)}
            onPress={onItemClick ? () => onItemClick(row, index) : undefined}
            {...(onItemClick ? { cursor: "pointer" } : {})}
            {...(rowMenu
              ? { flex: 1, backgroundColor: "transparent" }
              : {
                  borderBottomWidth: index === data.length - 1 ? 0 : 1,
                  backgroundColor: rowBackgroundColor,
                })}
          />
        );

        if (!rowMenu) return <Fragment key={key}>{listItem}</Fragment>;

        // rowMenuはListItemの兄弟要素として右端に配置する(iconAfterは使わない)。
        // ListItemのicon/iconAfterはgetIcon()経由でsize/colorを強制注入するアイコン専用の
        // クローン処理を通るため、対話的なメニュートリガーを置くのには向かない
        // (node_modules/@tamagui/list-item/src/ListItem.tsxで確認済み)。兄弟要素にすることで
        // onItemClick(行クリック)とメニューボタンのクリックが完全に分離される。
        return (
          <XStack
            key={key}
            alignItems="center"
            borderBottomWidth={index === data.length - 1 ? 0 : 1}
            borderColor="$borderColor"
            backgroundColor={rowBackgroundColor}
          >
            {listItem}
            {rowMenu(row, index)}
          </XStack>
        );
      })
    ) : (
      <ListItem backgroundColor={backgroundColor} title={<Text color="$color9">{emptyPlaceholder}</Text>} />
    );

  return (
    <YStack
      borderWidth={1}
      borderColor="$borderColor"
      borderRadius="$2"
      overflow="hidden"
      width="100%"
      maxWidth={maxWidth}
      marginHorizontal="auto"
    >
      <ScrollView maxHeight={bodyMaxHeight}>{items}</ScrollView>
    </YStack>
  );
}

// LayoutTableと同じ理由(無関係な状態変化での再構築防止)でmemo化
// (+ジェネリクスを保つためのキャスト)。
export const LayoutList = memo(LayoutListImpl) as typeof LayoutListImpl;
