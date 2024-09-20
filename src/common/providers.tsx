"use client";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { AdminGlobalProvider } from "./global/useAdminGlobalCtx";
import { SessionProvider } from "next-auth/react";
import ReactQueryProvider from "./cache/ReactQuery";
import { ConfigProvider } from "antd";
import locale from "antd/lib/locale/mn_MN";
import dayjs from "dayjs";
import "dayjs/locale/mn";
dayjs.locale("mn");

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AdminGlobalProvider>
        <ReactQueryProvider>
          <AntdRegistry>
            <ConfigProvider locale={locale}>{children}</ConfigProvider>
          </AntdRegistry>
        </ReactQueryProvider>
      </AdminGlobalProvider>
    </SessionProvider>
  );
}
