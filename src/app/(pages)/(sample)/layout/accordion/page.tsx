"use client";
import { YStack } from "tamagui";
import { Breadcrumb } from "@/components/parts/breadcrumb/Breadcrumb";
import { AccordionExclusive } from "@/components/layout/accordion/AccordionExclusive";
export default function AccordionSamplePage() {
  return (
    <YStack>
    <Breadcrumb
        pageTitle="アコーディオン"
        description="複数項目を同時に開ける独立モードと、1つだけ開く排他モードを切り替えられるアコーディオンのサンプルです。"
      />
      <AccordionExclusive/>
    </YStack>
  );
}
