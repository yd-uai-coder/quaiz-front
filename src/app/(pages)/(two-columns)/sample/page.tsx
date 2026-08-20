"use client";

import { H1, Paragraph } from "tamagui";

export default function TwoColumnsSamplePage() {
  return (
    <>
      <H1>2カラムレイアウトのサンプル</H1>
      <Paragraph color="$color11">
        このページの本文は(two-columns)/layout.tsxによって自動的に2カラム枠(PC幅比2:1・
        モバイル1カラム)でラップされています。
      </Paragraph>
    </>
  );
}
