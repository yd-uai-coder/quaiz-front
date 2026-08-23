import type { ReactNode } from "react";
import { RequireAuth } from "@/components/quiz/auth/RequireAuth";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return <RequireAuth>{children}</RequireAuth>;
}
