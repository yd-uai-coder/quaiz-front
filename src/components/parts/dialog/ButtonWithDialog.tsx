"use client";

import type { ReactNode } from "react";
import { AlertDialog, type ButtonProps } from "tamagui";
import { StyledButton } from "@/components/parts/styled/StyledButton";

export type ButtonWithDialogProps = Omit<ButtonProps, "children"> & {
  buttonLabel?: string;
  children: ReactNode;
};


export function ButtonWithDialog({
  buttonLabel="ButtonLabel",
  children,
  ...props
}:ButtonWithDialogProps){
  return(
        <AlertDialog >
          <AlertDialog.Trigger asChild>
            <StyledButton {...props}>
              {buttonLabel}
            </StyledButton>
          </AlertDialog.Trigger>
          <AlertDialog.Portal>
        <AlertDialog.Overlay
          key="overlay"
          transition="quick"
          opacity={0.5}
          backgroundColor="$background"
          enterStyle={{ opacity: 0 }}
          exitStyle={{ opacity: 0 }}
        />
        {children}
      </AlertDialog.Portal>
        </AlertDialog>

  );
}
