"use client";

import HomeStats from "@/features/stats/HomeStats";
import PatientByMonthChart from "@/features/stats/PatientByMonthChart";
import React from "react";
import { displayJson } from "@/common/utils";
import { Flex, Typography } from "antd";
import PatientLastWeekChart from "@/features/stats/PatientLastWeekChart";
const { Title } = Typography;
function AdminHomePage() {
  const patientData = [
    { date: "2024-08-07", count: 2 },
    { date: "2024-08-08", count: 2 },
    { date: "2024-08-09", count: 1 },
    { date: "2024-08-15", count: 1 },
    { date: "2024-08-19", count: 1 },
    { date: "2024-08-20", count: 1 },
    { date: "2024-08-25", count: 12 },
  ];
  return (
    <main>
      <Flex vertical gap={20}>
        <HomeStats />
        <Flex gap={50}>
          {/* <PatientByMonthChart year={"2024"} month={"08"} /> */}
          <PatientLastWeekChart />
        </Flex>
      </Flex>
    </main>
  );
}

export default AdminHomePage;
