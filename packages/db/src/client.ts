/**
 * 占位客户端：先固定 Schema 与连接入口。
 * 接入真实数据库时，在这里换成 Drizzle 驱动（或改为 Prisma），并读取 DATABASE_URL。
 */
export function getDatabaseUrl(): string | undefined {
  const value = process.env.DATABASE_URL?.trim();
  return value ? value : undefined;
}

export function describeDatabaseConnection(): {
  configured: boolean;
  driver: "drizzle-placeholder";
} {
  return {
    configured: Boolean(getDatabaseUrl()),
    driver: "drizzle-placeholder",
  };
}
