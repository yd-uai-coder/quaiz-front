"use client";

import { useState } from "react";

// 親選択に連動して子選択肢を管理する(無効時は自動リセット)
export function useCascadingSelection<Parent, Child>(
  initialParent: Parent,
  initialChild: Child,
  getChildOptions: (parent: Parent) => Child[],
  fallbackChild: (childOptions: Child[]) => Child
) {
  const [parent, setParentState] = useState(initialParent);
  const [child, setChild] = useState(initialChild);

  const childOptions = getChildOptions(parent);

  // 親を更新し、子が新しい選択肢に無ければリセットする
  function setParent(next: Parent) {
    setParentState(next);
    const nextOptions = getChildOptions(next);
    // 子が新しい選択肢に含まれない場合のみリセット
    if (!nextOptions.includes(child)) {
      setChild(fallbackChild(nextOptions));
    }
  }

  return { parent, setParent, child, setChild, childOptions };
}
