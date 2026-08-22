"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/stores/auth-store";
import { useHasMounted } from "@/lib/hooks/useHasMounted";
import { LoginRequiredDialog } from "@/components/parts/auth/LoginRequiredDialog";

// accessTokenはlocalStorageからpersistされるため、SSR時点では常に未ログイン扱いになる。
// マウント前にどちらかの見た目で描画するとハイドレーション不一致になるため、
// マウント完了まではuseHasMountedで抑制する(UserMenuと同じ理由)。
export function RequireAuth({ children }: { children: ReactNode }) {
  const mounted = useHasMounted();
  const accessToken = useAuthStore((s) => s.accessToken);
  const pathname = usePathname();
  const [open, setOpen] = useState(true);

  if (!mounted) return null;

  if (!accessToken) {
    return (
      <LoginRequiredDialog
        open={open}
        onClose={() => setOpen(false)}
        redirectTo={pathname}
        closeBehavior="redirectHome"
      />
    );
  }

  return <>{children}</>;
}
