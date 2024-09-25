"use client";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });
import { patientService } from "@/features/patient/patient.service";
import { DatePicker, DatePickerProps, Flex } from "antd";
import { Typography } from "antd";
import dayjs from "dayjs";

const { Text, Title } = Typography;
interface IPatientsMonthByMonth {
  month: string;
  count: number;
}

const MonthByMonth: React.FC = () => {
  const [dateRange, setDateRange] = useState<{
    minDate: string | null;
    maxDate: string | null;
  }>({
    minDate: null,
    maxDate: null,
  });

  const {
    data: patientsData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["total-patients-by-Month", dateRange],
    queryFn: () =>
      patientService.getPatientsMonthByMonth({
        min: dateRange.minDate || "2023-01-01",
        max: dateRange.maxDate || "2024-10-01",
        firstTime: false,
      }),
    enabled: !!dateRange.minDate && !!dateRange.maxDate,
  });

  const months = patientsData?.data?.map(
    (item: IPatientsMonthByMonth) => item.month
  );
  const counts = patientsData?.data?.map(
    (item: IPatientsMonthByMonth) => item.count
  );

  const options: any = {
    chart: {
      type: "bar",
      height: 350,
      width: "100%",
    },
    xaxis: {
      categories: months,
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

  const series = [
    {
      name: "нийт бүртгүүлсэн үйлчлүүлэгч",
      data: counts,
    },
  ];

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error fetching data</div>;

  const onChangeMinDate: DatePickerProps["onChange"] = (date, dateString) => {
    const formattedDate = date ? dayjs(date).format("YYYY-MM-DD") : "";
    setDateRange((prev) => ({
      ...prev,
      minDate: formattedDate,
    }));
  };
  const onChangeMaxDate: DatePickerProps["onChange"] = (date, dateString) => {
    const formattedDate = date ? dayjs(date).format("YYYY-MM-DD") : "";
    setDateRange((prev) => ({
      ...prev,
      maxDate: formattedDate,
    }));
  };

  return (
    <Flex gap={10} vertical>
      <Title level={5}>
        Тухайн огноо хоорондох сар бүрийн график: ( нийт үйлчлүүлсэн )
      </Title>
      <Flex gap={10}>
        <Flex align="center" gap={10}>
          Эхлэх огноо: <DatePicker onChange={onChangeMinDate} />
        </Flex>
        <Flex align="center" gap={10}>
          Дуусах огноо: <DatePicker onChange={onChangeMaxDate} />
        </Flex>
        {dateRange.minDate && dateRange.maxDate && (
          <Text type="danger" className=" ml-5 underline underline-offset-4">
            {dateRange.minDate} - {dateRange.maxDate} хүртэл
          </Text>
        )}
      </Flex>
      <div style={{ width: "100%", height: "400px" }}>
        <Chart options={options} series={series} type="line" height="100%" />
      </div>
    </Flex>
  );
};

export default MonthByMonth;
