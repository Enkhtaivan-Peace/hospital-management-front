"use client";
import ProtectedRoute from "@/common/auth/ProtectedRoute";
import useWindow from "@/common/window/useWindow";
import {
  HomeOutlined,
  AppstoreOutlined,
  TeamOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
} from "@ant-design/icons";
import { Button, Layout, Menu, MenuProps, theme, Avatar, Dropdown } from "antd";
import { Footer } from "antd/es/layout/layout";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const { Header, Sider, Content } = Layout;
import React, { useEffect, useState } from "react";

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
  const { status: sessionStatus } = useSession();

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  useEffect(() => {
    setCollapsed(!isLg);
  }, [browserWindow]);

  const dropDownItems: MenuProps["items"] = [
    {
      key: "1",
      label: (
        <Button type="text" onClick={() => router.push("/admin/profile")}>
          Профайл
        </Button>
      ),
    },
    {
      key: "2",
      label: (
        <Button
          type="text"
          onClick={() => {
            signOut();
          }}
        >
          Гарах
        </Button>
      ),
    },
  ];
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
          <div className="demo-logo-vertical" />
          <Menu theme="dark" mode="inline" defaultSelectedKeys={["1"]}>
            <Menu.Item key="sub1" icon={<HomeOutlined />} title="Нүүр хуудас">
              <Link href={"/admin"}>Нүүр хуудас</Link>
            </Menu.Item>
            <Menu.SubMenu
              key="sub2"
              icon={<TeamOutlined />}
              title="Үйлчлүүлэгч"
            >
              <Menu.Item key="1">
                <Link href="/admin/patients">Жагсаалт</Link>
              </Menu.Item>
              <Menu.Item key="2">
                <Link href="/admin/patients/history">Түүх</Link>
              </Menu.Item>
            </Menu.SubMenu>
            <Menu.SubMenu key="sub3" icon={<AppstoreOutlined />} title="Онош">
              <Menu.Item key="3">
                <Link href="/admin/diagnose">Жагсаалт</Link>
              </Menu.Item>
              <Menu.Item key="4">
                <Link href="/admin/diagnose/history">Түүх</Link>
              </Menu.Item>
            </Menu.SubMenu>
          </Menu>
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
              <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={() => setCollapsed(!collapsed)}
                style={{
                  fontSize: "16px",
                  width: 64,
                  height: 64,
                }}
              />
              {sessionStatus === "authenticated" && (
                <Dropdown
                  menu={{ items: dropDownItems }} // Correctly use 'items' here
                  placement="bottomRight"
                  arrow={{ pointAtCenter: true }}
                >
                  <Avatar className=" cursor-pointer" />
                </Dropdown>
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
            {children}
          </Content>
          <Footer style={{ textAlign: "center" }}>
            Оточ одь эмнэлэг © {new Date().getFullYear()} Систем хөгжүүлэгч
            С.Энхтайван
          </Footer>
        </Layout>
      </Layout>
    </ProtectedRoute>
  );
}
