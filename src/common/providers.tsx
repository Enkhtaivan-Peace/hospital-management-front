"use client";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { AdminGlobalProvider } from "./global/useAdminGlobalCtx";
import { SessionProvider } from "next-auth/react";
import ReactQueryProvider from "./cache/ReactQuery";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AdminGlobalProvider>
        <ReactQueryProvider>
          <AntdRegistry>{children}</AntdRegistry>;
        </ReactQueryProvider>
      </AdminGlobalProvider>
    </SessionProvider>
  );
}
