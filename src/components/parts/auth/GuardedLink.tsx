"use client";

import { useState, type ComponentProps } from "react";
import Link from "next/link";
import { useAuthStore } from "@/lib/stores/auth-store";
import { useHasMounted } from "@/lib/hooks/useHasMounted";
import { LoginRequiredDialog } from "@/components/parts/auth/LoginRequiredDialog";

function isProtectedPath(path: string) {
  return path === "/my-page" || path === "/quiz/generate" || path.startsWith("/quiz/edit/");
}

type GuardedLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

// 保護対象パスへの`next/link`の代替。未ログインでクリックされた場合は遷移を止め、
// 現在のページ上にログイン必須ダイアログを表示する(ページ遷移してからダイアログが
// 出る現行のRequireAuthとは別に、遷移前に案内するための入口)。
export function GuardedLink({ href, onClick, children, ...rest }: GuardedLinkProps) {
  const mounted = useHasMounted();
  const accessToken = useAuthStore((s) => s.accessToken);
  const [open, setOpen] = useState(false);
  const shouldGuard = mounted && !accessToken && isProtectedPath(href);

  return (
    <>
      <Link
        href={href}
        {...rest}
        onClick={(e) => {
          if (shouldGuard) {
            e.preventDefault();
            setOpen(true);
          }
          onClick?.(e);
        }}
      >
        {children}
      </Link>
      {shouldGuard && (
        <LoginRequiredDialog open={open} onClose={() => setOpen(false)} redirectTo={href} closeBehavior="stay" />
      )}
    </>
  );
}
