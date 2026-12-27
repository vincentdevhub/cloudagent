import { describeDatabaseConnection } from "@repo/db";
import { Card, CardDescription, CardTitle } from "@repo/ui";
import { formatTimestamp, greetingFor } from "@repo/utils";
import { FeedbackForm } from "@/components/feedback-form";
import { LiveCounter } from "@/components/live-counter";

export default function HomePage() {
  const database = describeDatabaseConnection();
  const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "App A";

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 px-6 py-12">
      <header className="space-y-3">
        <p className="text-sm font-medium tracking-wide text-slate-500">apps/app-a</p>
        <h1 className="text-4xl font-semibold tracking-tight">{appName}</h1>
        <p className="max-w-2xl text-base leading-7 text-slate-600">
          这是一个完整的全栈应用：页面、Server Actions 和 API Routes 都在同一个 Next.js 项目里。
          共享 UI 与工具函数通过 workspace 协议直接引用。
        </p>
      </header>

      <Card>
        <CardTitle>共享模块</CardTitle>
        <CardDescription>{greetingFor(appName)}</CardDescription>
        <dl className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
          <div>
            <dt className="text-slate-500">服务端时间</dt>
            <dd className="mt-1 font-medium">{formatTimestamp()}</dd>
          </div>
          <div>
            <dt className="text-slate-500">数据库占位</dt>
            <dd className="mt-1 font-medium">
              {database.configured ? "已配置 DATABASE_URL" : "尚未配置 DATABASE_URL"}
            </dd>
          </div>
        </dl>
        <div className="mt-5">
          <LiveCounter />
        </div>
      </Card>

      <FeedbackForm />

      <p className="text-sm text-slate-500">
        健康检查：
        <a className="ml-1 underline" href="/api/health">
          /api/health
        </a>
      </p>
    </main>
  );
}
