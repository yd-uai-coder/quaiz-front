"use client";

import { useState, type ComponentProps } from "react";
import Link from "next/link";
import { useAuthStore } from "@/features/auth/stores/auth-store";
import { useHasMounted } from "@/hooks/useHasMounted";
import { LoginRequiredDialog } from "@/features/auth/components/LoginRequiredDialog";

// 未ログインでは遷移させたくない保護対象パスか判定する
function isProtectedPath(path: string) {
  return path === "/my-page" || path === "/quiz/generate" || path.startsWith("/quiz/edit/");
}

type GuardedLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

// 未ログイン時は遷移前にログイン必須ダイアログを表示するリンク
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
          // 未ログインなら遷移を止めダイアログを表示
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
