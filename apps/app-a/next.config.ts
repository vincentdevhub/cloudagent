import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const appDir = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // 工作区包直接导出 TypeScript 源码。显式列入后，开发时由 Next 编译并参与热更新，无需预先打包。
  transpilePackages: ["@repo/ui", "@repo/utils", "@repo/db"],
  // 让独立部署时的文件追踪包含仓库根目录中的共享包。
  outputFileTracingRoot: path.join(appDir, "../.."),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default nextConfig;
