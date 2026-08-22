"use client";

import { H1, H4, Text, XStack, YStack } from "tamagui";
import { Column } from "@/components/parts/column/Column";
import { MENU_TREE } from "@/lib/menu-tree";
import { GuardedLink } from "@/components/parts/auth/GuardedLink";
import menuStyles from "@/components/layout/Menu.module.css";

function menuGroupColumns() {
  return MENU_TREE.map((group) => (
    <Column key={group.label}>
      <H4>{group.label}</H4>
      <YStack gap="$1.5">
        {group.children.map((item) => (
          <Text key={item.href} fontSize="$3" color="$color11">
            <GuardedLink href={item.href} className={menuStyles.navLink}>
              {item.label}
            </GuardedLink>
          </Text>
        ))}
      </YStack>
    </Column>
  ));
}

export function NotFoundContent() {
  return (
    <YStack gap="$6" paddingVertical="$6">
      <H1>指定のページは存在しません</H1>
      <XStack flexDirection="column" $md={{ flexDirection: "row" }} gap="$4">
        {menuGroupColumns()}
      </XStack>
    </YStack>
  );
}
