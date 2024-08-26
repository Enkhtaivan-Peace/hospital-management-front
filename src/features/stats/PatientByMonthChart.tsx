"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { usePatientByMonth } from "./stats.query";
import { IYearMonth } from "./stats.service";
import { Flex, Typography } from "antd";
const { Title } = Typography;
const PatientByMonthChart: React.FC<IYearMonth> = ({ year, month }) => {
  const { data, isLoading, isError } = usePatientByMonth({ year, month });

  if (!data) {
    return <div>Өгөгдөл байхгүй...</div>;
  }
  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error loading data</div>;
  }

  return (
    <Flex vertical gap={10}>
      <Title level={5}>
        Энэ сард шинээр бүртгүүлсэн үйлчлүүлэгч нар: {data.data.count}
      </Title>
      <LineChart width={600} height={300} data={[data.data]}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="count" stroke="#8884d8" />
      </LineChart>
    </Flex>
  );
};

export default PatientByMonthChart;
