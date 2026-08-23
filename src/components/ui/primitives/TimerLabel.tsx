import { Paragraph } from "tamagui";

type Props = {
  children: React.ReactNode;
};

// タイマー用の見出しラベルを表示する
export function TimerLabel({ children }: Props) {
  return <Paragraph>{children}</Paragraph>;
}