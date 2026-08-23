import type { ReactNode } from "react";
import TwoColumnsLayout from "@/components/layout/TwoColumnsLayout";

export default function Layout({ children }: { children: ReactNode }) {
  return <TwoColumnsLayout>{children}</TwoColumnsLayout>;
}
