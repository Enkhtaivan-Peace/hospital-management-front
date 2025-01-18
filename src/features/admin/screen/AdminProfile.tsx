"use client";

import { Tabs } from "antd";
import TabPane from "antd/es/tabs/TabPane";
import Purchase from "./Purchase";
import NotificationTable from "@/features/notification/Notification.table";
import AdminsTable from "./Admins.table";
import useSearch from "@/common/search/useSearch";

function AdminProfile() {
  const { resetQueryParams } = useSearch();
  return (
    <Tabs
      type="card"
      defaultActiveKey="1"
      onChange={(key) => {
        resetQueryParams();
        console.log(key);
      }}
    >
      <TabPane tab="Сануулга" key="1">
        <Purchase />
      </TabPane>
      <TabPane tab="Мэдэгдэл" key="2">
        <NotificationTable />
      </TabPane>
      <TabPane tab="Эмч нар" key="3">
        <AdminsTable />
      </TabPane>
      <TabPane tab="Эрхийн тохиргоо" key="4">
        Content of Tab 4
      </TabPane>
    </Tabs>
  );
}

export default AdminProfile;
