import { Paragraph } from "tamagui";

type Props = {
  seconds: number;
  active: boolean;
  timer_id?: string;
};

// 秒数を残り時間に応じた表記(時:分:秒/分:秒/秒)に変換する
function formatSeconds(totalSeconds: number) {
  const hour = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  // 一定以上なら時:分:秒表記
  if(totalSeconds>=360){
    return `${hour}時間:${minutes}分:${seconds}秒`;
  }else if(totalSeconds>=60){
    // 1分以上なら分:秒表記
    return `${minutes}分 ${seconds}秒`;
  }else{
    // それ未満は秒のみ表記
    return `${seconds}秒`;
  }
}

// 残り時間を整形して表示するタイマー数値表示
export function TimerValue({
  seconds,
  active,
  timer_id,
}: Props) {
  return (
    <Paragraph
      id={timer_id}
      fontSize="$10"
      lineHeight={32}
      color={active ? undefined : "$gray9"}
    >
      {formatSeconds(seconds)}
    </Paragraph>
  );
}