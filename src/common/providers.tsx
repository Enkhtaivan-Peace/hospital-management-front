"use client";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { AdminGlobalProvider } from "./global/useAdminGlobalCtx";
import { SessionProvider } from "next-auth/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AdminGlobalProvider>
        <AntdRegistry>{children}</AntdRegistry>;
      </AdminGlobalProvider>
    </SessionProvider>
  );
}
