"use client";
import { DatePicker, DatePickerProps, Typography } from "antd";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import { usePatientsMonthByDays } from "@/features/patient/patient.query";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });
import dayjs from "dayjs";
import { useServicesMonthByDays } from "@/features/hospitalService/hospitalService.query";
const { Title } = Typography;

interface PatientData {
  date: string;
  count: number;
}

export interface IPatientReportChart {
  firstTime?: boolean;
}

const PatientsMonthByDay = () => {
  const [date, setDate] = useState(dayjs(new Date()).format("YYYY-MM-DD"));
  const { data, isError } = useServicesMonthByDays({
    date,
    type: "reTime",
    cacheName: "dawtan-patients-by-month-by-day",
  });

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
      name: "давтан үйлчлүүлсэн",
      data: counts,
    },
  ];

  const onMonthChange: DatePickerProps["onChange"] = (date, dateString) => {
    // Set the selected month in the YYYY-MM-DD format (defaulting to day 1)
    setDate(dayjs(date).format("YYYY-MM-01"));
  };
  return (
    <div className="chart-container">
      <Title level={5}>
        Тухайн сарын өдөр бүрийн график: ( давтан үйлчлүүлсэн )
      </Title>
      <DatePicker
        picker="month" // Month picker
        onChange={onMonthChange} // Handle month change
        defaultValue={dayjs(date)} // Initial selected value
        format="YYYY-MM"
      />
      <Chart options={options} series={series} type="bar" height={350} />
    </div>
  );
};

export default PatientsMonthByDay;
