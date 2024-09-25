"use client";
import React, { useState } from "react";
import MonthByMonth from "./newPatient/MonthByMonth";
import PatientsMonthByDay from "./newPatient/MonthByDay";
import { ConfigProviderProps, Radio, RadioChangeEvent, Tabs } from "antd";
import PReportNewPatients from "./PReport.newPatients";
import PReportTotalPatients from "./PReport.totalPatients";
import PReportDetailPatients from "./PReport.detailPatients";

interface TabItem {
  label: string;
  key: string; // Use string type for keys
  children: React.ReactNode; // Children can be React nodes
}

const tabItems: TabItem[] = [
  {
    label: `Шинээр үйлчлүүлсэн`,
    key: `a-${Math.floor(Math.random() * 101)}`,
    children: <PReportNewPatients />,
  },
  {
    label: `Давтан үйлчлүүлсэн`,
    key: `b-${Math.floor(Math.random() * 101)}`,
    children: <PReportDetailPatients />,
  },
  {
    label: `Нийт үйлчлүүлэгч`,
    key: `c-${Math.floor(Math.random() * 101)}`,
    children: <PReportTotalPatients />,
  },
];

function PatientsReportsPage() {
  return (
    <div>
      <Tabs defaultActiveKey="1" type="card" size={"small"} items={tabItems} />
    </div>
  );
}

export default PatientsReportsPage;
