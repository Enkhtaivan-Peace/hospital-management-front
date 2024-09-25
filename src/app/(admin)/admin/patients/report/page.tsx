"use client";
import React, { useEffect, useState } from "react";
import { Tabs } from "antd";
import PReportNewPatients from "./PReport.newPatients";
import PReportTotalPatients from "./PReport.totalPatients";
import PReportDetailPatients from "./PReport.dawtanPatients";
import PReportUzleg from "./PReportUzleg";

interface TabItem {
  label: string;
  key: string;
  children: React.ReactNode;
}

function PatientsReportsPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Ensures the component renders only on the client side
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null; // Avoid rendering on the server
  }

  const tabItems: TabItem[] = [
    {
      label: `Үзлэгийн тайлан`,
      key: `tailan-1}`,
      children: <PReportUzleg />,
    },
    {
      label: `Шинээр үйлчлүүлсэн`,
      key: `tailan-2`,
      children: <PReportNewPatients />,
    },
    {
      label: `Давтан үйлчлүүлсэн`,
      key: `tailan-3`,
      children: <PReportDetailPatients />,
    },
    {
      label: `Нийт үйлчлүүлэгч`,
      key: `tailan-4`,
      children: <PReportTotalPatients />,
    },
  ];
  return (
    <div>
      <Tabs defaultActiveKey="1" type="card" size={"small"} items={tabItems} />
    </div>
  );
}

export default PatientsReportsPage;
