"use client";
import ProtectedRoute from "@/common/auth/ProtectedRoute";
import useWindow from "@/common/window/useWindow";
import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Button, Layout, MenuProps, theme, Avatar, Dropdown, Flex } from "antd";
import { Footer } from "antd/es/layout/layout";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const { Header, Sider, Content } = Layout;
import React, { useEffect, useState } from "react";
import Aside from "./admin/layouts/Aside";
import DynamicBreadCrumb from "@/common/breadcrumb/DynamicBreadCrumb";
import { MANAGE_CACHE, ManageQuery } from "@/features/manage/manage.query";
import { useQueryClient } from "@tanstack/react-query";
import PurchaseInfo from "@/features/admin/screen/PurchaseInfo";
import PurchaseInfoModal from "@/features/admin/screen/PurchaseInfo.modal";
import BellBadge from "@/ui/BellBadge";

const siderStyle: React.CSSProperties = {
  overflow: "auto",
  height: "100vh",
  position: "fixed",
  insetInlineStart: 0,
  top: 0,
  bottom: 0,
  scrollbarWidth: "thin",
  scrollbarColor: "unset",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const { isLg, browserWindow } = useWindow();
  const [collapsed, setCollapsed] = useState(false);
  const { data: session, status: sessionStatus } = useSession();
  ManageQuery.useDetail(1);
  const queryClient = useQueryClient();
  const cachedManageData: any = queryClient.getQueryData([MANAGE_CACHE]);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const [open, setOpen] = useState(cachedManageData?.data?.isWarning);

  useEffect(() => {
    if (
      session?.user?.role !== "super-admin" &&
      cachedManageData?.data?.isAccept &&
      cachedManageData?.data?.isWarning &&
      !open
    ) {
      const delayTime = cachedManageData?.data?.delayTime || 10;
      const interval = setInterval(() => {
        setOpen(true);
      }, delayTime * 1000); // тухайн хугацаа тутамд төлбөр төлөх тухай модаль нээгдэнэ

      return () => {
        clearInterval(interval);
      };
    }
  }, [cachedManageData]);

  useEffect(() => {
    setCollapsed(!isLg);
  }, [browserWindow]);

  const dropDownItems: MenuProps["items"] = [
    {
      key: "1",
      label: (
        <Button type="text" block onClick={() => router.push("/admin/profile")}>
          Профайл
        </Button>
      ),
    },
    {
      key: "2",
      label: (
        <Button
          type="text"
          block
          onClick={() => {
            signOut();
          }}
        >
          Гарах
        </Button>
      ),
    },
  ];

  const renderChildren = (): React.ReactNode => {
    if (session?.user?.role === "super-admin") return children;

    if (cachedManageData?.data?.isAccept) {
      if (cachedManageData?.data?.isWarning) {
        return (
          <>
            <PurchaseInfoModal open={open} setOpen={setOpen} />
            {children}
          </>
        );
      }
      return children;
    } else {
      return <PurchaseInfo />;
    }
  };
  return (
    <ProtectedRoute>
      <Layout>
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          style={siderStyle}
          breakpoint="lg"
          collapsedWidth={isLg ? "80" : 0}
        >
          <Aside />
        </Sider>
        <Layout
          style={{
            marginInlineStart: isLg
              ? collapsed
                ? 100
                : 200
              : collapsed
              ? 0
              : 200,
          }}
        >
          <Header style={{ padding: 0, background: colorBgContainer }}>
            <div className="flex justify-between items-center pr-4 md:pr-10">
              <div className="flex items-center gap-5">
                <Button
                  type="text"
                  icon={
                    collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />
                  }
                  onClick={() => setCollapsed(!collapsed)}
                  style={{
                    fontSize: "16px",
                    width: 64,
                    height: 64,
                  }}
                />
                <DynamicBreadCrumb />
              </div>
              {sessionStatus === "authenticated" && (
                <Flex gap={30} align="center" justify="center">
                  <BellBadge overflowCount={1} />
                  <Dropdown
                    menu={{ items: dropDownItems }}
                    placement="bottomRight"
                    arrow={{ pointAtCenter: true }}
                  >
                    <Avatar className=" cursor-pointer">
                      <UserOutlined />
                    </Avatar>
                  </Dropdown>
                </Flex>
              )}
            </div>
          </Header>
          <Content
            style={{
              margin: collapsed ? "24px 0" : "24px 16px",
              padding: 24,
              minHeight: 280,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            {renderChildren()}
          </Content>
          <Footer style={{ textAlign: "center" }}>
            Оточ одь эмнэлэг © {new Date().getFullYear()} <br />
            Систем хөгжүүлэгч С.Энхтайван
          </Footer>
        </Layout>
      </Layout>
    </ProtectedRoute>
  );
}
