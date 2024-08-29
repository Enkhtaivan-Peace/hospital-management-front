"use client";

import HomeStats from "@/features/stats/HomeStats";
import PatientByMonthChart from "@/features/stats/PatientByMonthChart";
import React from "react";
import { displayJson } from "@/common/utils";
import { Flex } from "antd";
import PatientLastWeekChart from "@/features/stats/PatientLastWeekChart";

function AdminHomePage() {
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
