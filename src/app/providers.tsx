"use client";

import { useRef, type ReactNode } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { NextThemeProvider, useRootTheme } from "@tamagui/next-theme";
import { Toast, ToastProvider, ToastViewport, useToastState } from "@tamagui/toast";
import { TamaguiProvider } from "tamagui";
import tamaguiConfig from "../../tamagui.config";


const EARLY_THEME_SCRIPT = `!function(){try {var d=document.documentElement.classList;d.remove('t_dark');d.remove('t_light');var e=localStorage.getItem('theme');if("system"===e||(!e&&true)){var t="(prefers-color-scheme: dark)",m=window.matchMedia(t);m.media!==t||m.matches?d.add('t_dark'):d.add('t_light')}else if(e){var x={"dark":"t_dark","light":"t_light"};d.add(x[e])}}catch(e){}}()`;

// @tamagui/toast/v2のToasterはToast.Item内部でaccessibilityLabelをそのままDOMのdivへ
// 転送してしまい、「React does not recognize the accessibilityLabel prop」という
// コンソールエラーが全ページで出る不具合があった(v2固有、v1のToastComponent系には
// この転送コードが存在しない)。そのため枯れたv1 API(ToastProvider/ToastViewport/Toast)で
// 表示する。公式ドキュメントのuseToastState()によるレンダリングパターンをそのまま使用。
function CurrentToast() {
  const currentToast = useToastState();
  if (!currentToast || currentToast.isHandledNatively) return null;
  return (
    <Toast key={currentToast.id} duration={currentToast.duration}>
      <Toast.Title>{currentToast.title}</Toast.Title>
    </Toast>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useRootTheme();
  // useServerInsertedHTML's callback re-fires on every streaming flush
  // boundary during SSR, not just once - without this guard the script gets
  // duplicated into the HTML once per flush (observed 8x in this app,
  // including one copy injected after the closing </html> tag).
  const insertedThemeScript = useRef(false);

  useServerInsertedHTML(() => {
    if (insertedThemeScript.current) return null;
    insertedThemeScript.current = true;
    return (
      <script
        id="early-theme-script"
        dangerouslySetInnerHTML={{ __html: EARLY_THEME_SCRIPT }}
      />
    );
  });

  return (
    <NextThemeProvider
      onChangeTheme={(next) => setTheme(next as "light" | "dark")}
    >
      <TamaguiProvider config={tamaguiConfig} defaultTheme={theme}>
        <ToastProvider>
          {children}
          <CurrentToast />
          <ToastViewport bottom={0} left={0} right={0} alignItems="center" />
        </ToastProvider>
      </TamaguiProvider>
    </NextThemeProvider>
  );
}
