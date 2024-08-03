"use client";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { AdminGlobalProvider } from "./global/useAdminGlobalCtx";
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AdminGlobalProvider>
      <AntdRegistry>{children}</AntdRegistry>;
    </AdminGlobalProvider>
  );
}
