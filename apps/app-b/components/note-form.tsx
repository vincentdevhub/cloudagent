"use client";

import { useActionState } from "react";
import { Button, Card, CardDescription, CardTitle } from "@repo/ui";
import { submitNote, type FeedbackState } from "@/app/actions";

const initialState: FeedbackState = { ok: false, message: "" };

export function NoteForm() {
  const [state, action, pending] = useActionState(submitNote, initialState);

  return (
    <Card>
      <CardTitle>运营备注</CardTitle>
      <CardDescription>App B 使用同一套 UI 与校验，但 Server Action 属于本应用。</CardDescription>
      <form action={action} className="mt-5 space-y-4">
        <label className="block text-sm font-medium text-slate-700">
          负责人
          <input
            name="name"
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-slate-400"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          备注
          <textarea
            name="message"
            rows={4}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-slate-400"
          />
        </label>
        <Button type="submit" disabled={pending}>
          {pending ? "保存中…" : "保存备注"}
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
