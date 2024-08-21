import React, { useEffect } from "react";
import {
  HomeOutlined,
  AppstoreOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { Menu } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

function Aside() {
  const { data: session, status } = useSession();
  const router = useRouter();
  console.log(session);
  console.log(status);
  // useEffect(() => {
  //   if (!session) router.push("/login");
  // }, []);
  return (
    <>
      <div className="demo-logo-vertical" />
      <Menu theme="dark" mode="inline" defaultSelectedKeys={["0"]}>
        <Menu.Item key="sub1" icon={<HomeOutlined />} title="Нүүр хуудас">
          <Link href={"/admin"}>Нүүр хуудас</Link>
        </Menu.Item>
        <Menu.SubMenu key="sub2" icon={<TeamOutlined />} title="Үйлчлүүлэгч">
          <Menu.Item key="1">
            <Link href="/admin/patients">Жагсаалт</Link>
          </Menu.Item>
          <Menu.Item key="2">
            <Link href="/admin/patients/history">Түүх</Link>
          </Menu.Item>
        </Menu.SubMenu>
        <Menu.SubMenu key="sub3" icon={<AppstoreOutlined />} title="Онош">
          <Menu.Item key="3">
            <Link href="/admin/diagnose">Уламжлалт</Link>
          </Menu.Item>
          <Menu.Item key="4">
            <Link href="/admin/diagnoseEurope">Европ</Link>
          </Menu.Item>
          <Menu.Item key="5">
            <Link href="/admin/diagnose/history">Түүх</Link>
          </Menu.Item>
        </Menu.SubMenu>
        <Menu.SubMenu key="sub4" icon={<AppstoreOutlined />} title="Шинжилгээ">
          <Menu.Item key="6">
            <Link href="/admin/examinations">Жагсаалт</Link>
          </Menu.Item>
        </Menu.SubMenu>
      </Menu>
    </>
  );
}

export default Aside;
