"use server";

import { revalidatePath } from "next/cache";
import { parseFeedback } from "@repo/utils";

export type FeedbackState = {
  ok: boolean;
  message: string;
};

export async function submitNote(
  _previous: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  const parsed = parseFeedback({
    name: String(formData.get("name") ?? ""),
    message: String(formData.get("message") ?? ""),
  });

  if (!parsed.success) {
    return { ok: false, message: parsed.error };
  }

  revalidatePath("/");
  return {
    ok: true,
    message: `App B 已记录 ${parsed.data.name} 的备注`,
  };
}
