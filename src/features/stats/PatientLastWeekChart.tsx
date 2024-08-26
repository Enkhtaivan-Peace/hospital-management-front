"use client";
import { Typography } from "antd";
import React from "react";
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

import { usePatientLastWeek } from "./stats.query";
const { Title } = Typography;

interface PatientData {
  date: string;
  count: number;
}

const PatientLastWeekChart = () => {
  const { data, isError } = usePatientLastWeek();
  const dates = data?.data?.map((entry: PatientData) => entry.date);
  const counts = data?.data?.map((entry: PatientData) => entry.count);

  // Chart options
  const options: any = {
    chart: {
      type: "bar",
      height: 350,
      width: "100%",
    },
    xaxis: {
      categories: dates,
    },
    // title: {
    //   text: "Сүүлийн сард үйлчүүлсэн хүмүүс",
    //   align: "center",
    // },
    dataLabels: {
      enabled: true,
    },
    plotOptions: {
      bar: {
        dataLabels: {
          position: "top", // position of data labels
        },
      },
    },
  };

  // Series data for the chart
  const series = [
    {
      name: "Бүртгүүлсэн тоо",
      data: counts,
    },
  ];

  return (
    <div className="chart-container">
      <Title level={5}>Сүүлийн сард шинээр бүртгэгдсэн үйлчлүүлэгчид:</Title>
      <Chart options={options} series={series} type="bar" height={350} />
    </div>
  );
};

export default PatientLastWeekChart;
