"use client";

import { useActionState } from "react";
import { Button, Card, CardDescription, CardTitle } from "@repo/ui";
import { submitFeedback, type FeedbackState } from "@/app/actions";

const initialState: FeedbackState = { ok: false, message: "" };

export function FeedbackForm() {
  const [state, action, pending] = useActionState(submitFeedback, initialState);

  return (
    <Card>
      <CardTitle>留言</CardTitle>
      <CardDescription>
        客户端表单调用本应用的 Server Action，校验规则来自 @repo/utils。
      </CardDescription>
      <form action={action} className="mt-5 space-y-4">
        <label className="block text-sm font-medium text-slate-700">
          姓名
          <input
            name="name"
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-slate-400"
            placeholder="例如：林夏"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          留言
          <textarea
            name="message"
            rows={4}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-slate-400"
            placeholder="写一句想同步给 App A 的内容"
          />
        </label>
        <Button type="submit" disabled={pending}>
          {pending ? "提交中…" : "提交留言"}
        </Button>
        {state.message ? (
          <p className={state.ok ? "text-sm text-emerald-700" : "text-sm text-rose-700"} role="status">
            {state.message}
          </p>
        ) : null}
      </form>
    </Card>
  );
}
