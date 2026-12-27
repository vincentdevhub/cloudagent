export function formatTimestamp(date = new Date()): string {
  return new Intl.DateTimeFormat("zh-CN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Taipei",
  }).format(date);
}

export function greetingFor(appName: string): string {
  return `${appName} 已接入共享工具包`;
}
