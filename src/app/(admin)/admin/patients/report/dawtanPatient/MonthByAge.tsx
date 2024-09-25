"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { DatePicker, DatePickerProps, Flex, Typography } from "antd";
import { usePatientsMonthByAge } from "@/features/patient/patient.query";
import { ApexOptions } from "apexcharts"; // Import ApexOptions for typing
import dayjs from "dayjs";
import { IPatientReportChart } from "./MonthByDay";
import { useServicesMonthByAge } from "@/features/hospitalService/hospitalService.query";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });
const { Text, Title } = Typography;

const PatientsByMonthCategorizedByAge = ({
  firstTime,
}: IPatientReportChart) => {
  const [chartData, setChartData] = useState<
    { month: string; counts: number[] }[]
  >([]);
  const [ageGroups] = useState<string[]>([
    "0-9",
    "10-19",
    "20-29",
    "30-39",
    "40-49",
    "50-59",
    "60-69",
    "70-79",
    "80-89",
    "90+",
  ]); // Define your age groups
  const [dateRange, setDateRange] = useState<{
    minDate: string | null;
    maxDate: string | null;
  }>({
    minDate: null,
    maxDate: null,
  });

  // const {
  //   data: patientsData,
  //   isLoading,
  //   error,
  // } = usePatientsMonthByAge({
  //   min: dateRange.minDate!,
  //   max: dateRange.maxDate!,
  //   firstTime: firstTime ?? false,
  //   cacheName: "patients-by-month-by-age",
  // });

  const {
    data: patientsData,
    isLoading,
    error,
  } = useServicesMonthByAge({
    min: dateRange.minDate!,
    max: dateRange.maxDate!,
    type: "reTime",
    cacheName: "dawtan-patient-month-by-age",
  });

  useEffect(() => {
    if (patientsData) {
      const transformedData: { month: string; counts: number[] }[] = [];

      // Process the incoming data
      patientsData?.data?.forEach(
        (item: { month: string; ageGroup: string; count: number }) => {
          const monthData = transformedData.find(
            (data) => data.month === item.month
          );
          if (monthData) {
            const ageIndex = ageGroups.indexOf(item.ageGroup);
            if (ageIndex !== -1) {
              monthData.counts[ageIndex] =
                (monthData.counts[ageIndex] || 0) + item.count;
            }
          } else {
            const counts = Array(ageGroups.length).fill(0);
            const ageIndex = ageGroups.indexOf(item.ageGroup);
            if (ageIndex !== -1) {
              counts[ageIndex] = item.count;
            }
            transformedData.push({ month: item.month, counts });
          }
        }
      );

      setChartData(transformedData);
    }
  }, [patientsData, ageGroups]);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error fetching data</div>;

  // Prepare chart options
  const options: ApexOptions = {
    chart: {
      type: "bar", // Specify the type as a literal
      height: 350,
    },
    xaxis: {
      categories: chartData.map(({ month }) => month),
    },
    plotOptions: {
      bar: {
        horizontal: false,
      },
    },
    dataLabels: {
      enabled: true,
    },
    // title: {
    //   text: "Насны хувьд ангилсан график",
    //   align: "center",
    // },
  };

  // Prepare series data
  const series = ageGroups.map((ageGroup, index) => ({
    name: ageGroup,
    data: chartData.map(({ counts }) => counts[index]),
  }));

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
    <div className="chart-container">
      <Title level={5}>
        Тухайн огноо хооронд насны хувьд ангилсан график: ( давтан үйлчлүүлсэн )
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
      <Chart options={options} series={series} type="bar" height={350} />
    </div>
  );
};

export default PatientsByMonthCategorizedByAge;
