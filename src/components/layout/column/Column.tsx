import type { ReactNode } from "react";
import { YStack } from "tamagui";

export function Column({ children }: { children: ReactNode })  {
  return(
    <YStack gap="$4" flexGrow={1} flexBasis={280} minWidth={280}>
      {children}
    </YStack>    
  );
}