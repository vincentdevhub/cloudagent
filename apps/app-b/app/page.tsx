import { describeDatabaseConnection } from "@repo/db";
import { Card, CardDescription, CardTitle } from "@repo/ui";
import { formatTimestamp, greetingFor } from "@repo/utils";
import { NoteForm } from "@/components/note-form";

export default function HomePage() {
  const database = describeDatabaseConnection();
  const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "App B";

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 px-6 py-12">
      <header className="space-y-3">
        <p className="text-sm font-medium tracking-wide text-slate-500">apps/app-b</p>
        <h1 className="text-4xl font-semibold tracking-tight">{appName}</h1>
        <p className="max-w-2xl text-base leading-7 text-slate-600">
          第二个独立全栈应用。它不依赖 App A 的进程，只通过 packages 复用 UI、校验和数据库占位。
        </p>
      </header>

      <Card>
        <CardTitle>跨应用复用</CardTitle>
        <CardDescription>{greetingFor(appName)}</CardDescription>
        <p className="mt-4 text-sm text-slate-700">服务端时间：{formatTimestamp()}</p>
        <p className="mt-2 text-sm text-slate-700">
          数据库占位：{database.configured ? "已配置 DATABASE_URL" : "尚未配置 DATABASE_URL"}
        </p>
      </Card>

      <NoteForm />

      <p className="text-sm text-slate-500">
        健康检查：
        <a className="ml-1 underline" href="/api/health">
          /api/health
        </a>
      </p>
    </main>
  );
}
