"use client";

import { useState } from "react";
import { Button } from "@repo/ui";

export function LiveCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center gap-3">
      <Button variant="secondary" onClick={() => setCount((value) => value + 1)}>
        客户端计数 {count}
      </Button>
      <span className="text-sm text-slate-500">按钮来自 @repo/ui，修改共享包后应立即热更新。</span>
    </div>
  );
}
