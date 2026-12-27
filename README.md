# 一体化全栈 Monorepo

`apps/` 下的每个子项目都是完整的 Next.js 全栈应用，自带页面、Server Actions 和 API Routes。`packages/` 只放跨应用共享模块，不拆独立的前端仓或后端仓。

当前示例：

- `apps/app-a`：端口 3000
- `apps/app-b`：端口 3001

## 目录职责

```text
.
├── apps/
│   ├── app-a/                 # 完整全栈应用
│   └── app-b/                 # 完整全栈应用
├── packages/
│   ├── ui/                    # 共享 React UI
│   ├── utils/                 # 工具函数、Zod 校验、类型
│   ├── db/                    # 共享 Schema 与连接占位
│   └── config/                # ESLint 与 TypeScript 基础配置
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── tsconfig.base.json
```

| 路径 | 职责 |
| --- | --- |
| `apps/*` | 可独立开发、构建、部署的全栈应用 |
| `packages/ui` | 跨应用复用的 React 组件，直接导出 TSX |
| `packages/utils` | 通用函数、Zod schema、共享类型 |
| `packages/db` | Drizzle Schema 与连接入口占位 |
| `packages/config` | 统一 ESLint flat config 与 TypeScript 变体 |
| 根目录配置 | pnpm workspace、Turborepo 任务图、共享编译选项 |

## 从零初始化

本仓库已经按下面的流程落好。若要在空目录复现：

```bash
corepack enable
corepack prepare pnpm@12.31.0 --activate

mkdir fullstack-monorepo && cd fullstack-monorepo
git init
pnpm init

# 写入 pnpm-workspace.yaml、turbo.json、tsconfig.base.json、apps/*、packages/*
pnpm install

cp apps/app-a/.env.example apps/app-a/.env.local
cp apps/app-b/.env.example apps/app-b/.env.local

pnpm dev
```

- App A: http://localhost:3000
- App B: http://localhost:3001

只启动一个应用：

```bash
pnpm dev:app-a
pnpm dev:app-b
```

常用检查：

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm build:app-a
```

## 新增一个全栈子应用

1. 复制最接近的应用，例如 `apps/app-a` -> `apps/app-c`。
2. 把 `package.json` 的 `name` 改成 `@repo/app-c`，并把 `dev` / `start` 端口改成未占用端口，例如 `3002`。
3. 更新 `app/layout.tsx` 的标题、`.env.example`，以及页面文案。
4. 确认 `next.config.ts` 仍包含：

```ts
transpilePackages: ["@repo/ui", "@repo/utils", "@repo/db"]
```

5. 确认依赖仍使用 workspace 协议：

```json
{
  "dependencies": {
    "@repo/ui": "workspace:*",
    "@repo/utils": "workspace:*",
    "@repo/db": "workspace:*"
  }
}
```

6. 在仓库根目录执行：

```bash
pnpm install
cp apps/app-c/.env.example apps/app-c/.env.local
pnpm turbo run dev --filter=@repo/app-c
```

`pnpm-workspace.yaml` 已包含 `apps/*`，新目录会自动加入 workspace。根脚本如需快捷入口，可再加 `dev:app-c`。

## 跨包引用与热更新

`apps/app-a/package.json` 通过 `workspace:*` 引用共享包。服务端页面、Route Handler 和客户端组件都可以直接 import：

```tsx
import { Button } from "@repo/ui";
import { parseFeedback } from "@repo/utils";
```

这些包导出的是 TypeScript 源码，没有预构建步骤。`next.config.ts` 中的 `transpilePackages` 让 Next.js 在开发时编译它们，修改 `packages/ui` 或 `packages/utils` 后由当前应用热更新。

## 环境变量

- 每个应用维护自己的 `.env.local`，不要把业务密钥放到仓库根目录。
- Turborepo 默认不加载 `.env` 文件；Next.js 会读取应用目录下的 env 文件。
- `turbo.json` 用 `env` 把 `APP_NAME`、`DATABASE_URL` 纳入任务哈希，并用 `inputs` 纳入 `.env` / `.env.*` 的变化。
- `NEXT_PUBLIC_*` 由 Turborepo 的 Next.js 框架推断自动纳入哈希。
- 默认 `envMode` 是 `strict`：未声明的变量不会进入任务运行时。只影响运行、不影响产物的变量放到 `passThroughEnv`。

## Tailwind CSS

Tailwind v4 只扫描当前应用目录。共享组件的 class 需要显式登记：

1. `packages/ui/src/styles.css` 使用 `@source "./"`。
2. 应用的 `globals.css` 先 `@import "tailwindcss"`，再 `@import "@repo/ui/styles.css"`。
3. 应用里再写一条 `@source` 指向 `packages/ui/src`，防止解析路径变化后漏扫。

## 独立部署到 Vercel

以 App A 为例：

| 设置 | 值 |
| --- | --- |
| Root Directory | `apps/app-a` |
| Install Command | 留空，或 `cd ../.. && pnpm install` |
| Build Command | `cd ../.. && pnpm turbo run build --filter=@repo/app-a` |
| Output | Next.js 默认 |

在 Vercel 项目中只配置 App A 自己的环境变量。`outputFileTracingRoot` 已指向仓库根目录，便于追踪 workspace 包。

## TypeScript 版本

仓库启用了 ESLint。`typescript-eslint` 和 `eslint-config-next` 仍依赖 TypeScript 6 的编译器 API，因此 `typescript` 固定为 6.0.3。TypeScript 7 是当前 npm latest，但直接替换会导致 ESLint 配置加载失败。
