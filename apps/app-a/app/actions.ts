"use server";

import { revalidatePath } from "next/cache";
import { parseFeedback } from "@repo/utils";

export type FeedbackState = {
  ok: boolean;
  message: string;
};

export async function submitFeedback(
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
    message: `已收到 ${parsed.data.name} 的留言`,
  };
}
