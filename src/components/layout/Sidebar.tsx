
import { QuizSidebar } from "@/features/quiz/components/QuizSidebar";


// 2カラムレイアウトのサイドバー内容を差し替え可能にする薄いラッパー
export function Sidebar() {
  return(
    // 実際の表示内容はQuizSidebarへ委譲
    <QuizSidebar/>
  );
}
