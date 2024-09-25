"use client";
import React, { useState } from "react";
import {
  DatePicker,
  DatePickerProps,
  Typography,
  Table,
  Spin,
  Alert,
  Flex,
  TableColumnsType,
  Button,
} from "antd";
import dayjs from "dayjs";
import { useServicesMonthByDays } from "@/features/hospitalService/hospitalService.query";
import * as XLSX from "xlsx";
const { Title } = Typography;

function PReportUzleg() {
  const [date, setDate] = useState(dayjs(new Date()).format("YYYY-MM-DD"));

  const { data, isLoading, isError } = useServicesMonthByDays({
    date,
    cacheName: "uzlegiin-tailan-month-by-days",
  });

  const onMonthChange: DatePickerProps["onChange"] = (date, dateString) => {
    // Set the selected month in the YYYY-MM-DD format (defaulting to day 1)
    setDate(dayjs(date).format("YYYY-MM-01"));
  };

  const columns: TableColumnsType<any> = [
    {
      title: "Огноо",
      dataIndex: "date",
      key: "date",
      width: 110,
    },
    {
      title: "Нийт",
      dataIndex: "count",
      key: "count",
      width: 70,
    },
    {
      title: "Эр",
      dataIndex: "maleCount",
      key: "maleCount",
      width: 55,
    },
    {
      title: "Эм",
      dataIndex: "femaleCount",
      key: "femaleCount",
      width: 55,
    },

    {
      title: "Анхан",
      dataIndex: "firstTimeCount",
      key: "firstTimeCount",
      width: 74,
    },
    {
      title: "Давтан",
      dataIndex: "reTimeCount",
      key: "reTimeCount",
      width: 81,
    },
    {
      title: "Хяналт",
      dataIndex: "inControlCount",
      key: "inControlCount",
      width: 80,
    },
    // Age group columns
    {
      title: "1 нас",

      children: [
        {
          title: "эр",
          dataIndex: "male_age_0_1",
          key: "male_age_0_1",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_0_1",
          key: "female_age_0_1",
          width: 60,
        },
      ],
    },
    {
      title: "1-4 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_1_4",
          key: "male_age_1_4",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_1_4",
          key: "female_age_1_4",
          width: 60,
        },
      ],
    },
    {
      title: "5-9 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_5_9",
          key: "male_age_5_9",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_5_9",
          key: "female_age_5_9",
          width: 60,
        },
      ],
    },
    {
      title: "10-14 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_10_14",
          key: "male_age_10_14",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_10_14",
          key: "female_age_10_14",
          width: 60,
        },
      ],
    },
    {
      title: "15-19 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_15_19",
          key: "male_age_15_19",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_15_19",
          key: "female_age_15_19",
          width: 60,
        },
      ],
    },
    {
      title: "20-24 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_20_24",
          key: "male_age_20_24",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_20_24",
          key: "female_age_20_24",
          width: 60,
        },
      ],
    },
    {
      title: "25-29 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_25_29",
          key: "male_age_25_29",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_25_29",
          key: "female_age_25_29",
          width: 60,
        },
      ],
    },
    {
      title: "30-34 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_30_34",
          key: "male_age_30_34",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_30_34",
          key: "female_age_30_34",
          width: 60,
        },
      ],
    },
    {
      title: "35-39 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_35_39",
          key: "male_age_35_39",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_35_39",
          key: "female_age_35_39",
          width: 60,
        },
      ],
    },
    {
      title: "40-44 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_40_44",
          key: "male_age_40_44",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_40_44",
          key: "female_age_40_44",
          width: 60,
        },
      ],
    },
    {
      title: "45-49 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_45_49",
          key: "male_age_45_49",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_45_49",
          key: "female_age_45_49",
          width: 60,
        },
      ],
    },
    {
      title: "50-54 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_50_54",
          key: "male_age_50_54",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_50_54",
          key: "female_age_50_54",
          width: 60,
        },
      ],
    },
    {
      title: "55-59 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_55_59",
          key: "male_age_55_59",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_55_59",
          key: "female_age_55_59",
          width: 60,
        },
      ],
    },
    {
      title: "60-64 нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_60_64",
          key: "male_age_60_64",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_60_64",
          key: "female_age_60_64",
          width: 60,
        },
      ],
    },
    {
      title: "65+ нас",
      children: [
        {
          title: "эр",
          dataIndex: "male_age_65_plus",
          key: "male_age_65_plus",
          width: 60,
        },
        {
          title: "эм",
          dataIndex: "female_age_65_plus",
          key: "female_age_65_plus",
          width: 60,
        },
      ],
    },
    // Add more columns as needed
  ];

  const handleExport = () => {
    if (!data?.data || data.data.length === 0) return; // Ensure there's data to export

    // Create a new workbook
    const workbook = XLSX.utils.book_new();

    // Define static columns to match your Ant Design table
    const staticColumns = [
      { label: "Огноо", key: "date" },
      { label: "Нийт", key: "count" },
      { label: "Эр", key: "maleCount" },
      { label: "Эм", key: "femaleCount" },
      { label: "Анхан", key: "firstTimeCount" },
      { label: "Давтан", key: "reTimeCount" },
      { label: "Хяналт", key: "inControlCount" },
    ];

    // Prepare dynamic age category labels and keys
    const ageCategories = [
      { label: "1 нас", key: "age_1" },
      { label: "1-4 нас", key: "age_1_4" },
      { label: "5-9 нас", key: "age_5_9" },
      { label: "10-14 нас", key: "age_10_14" },
      { label: "15-19 нас", key: "age_15_19" },
      { label: "20-24 нас", key: "age_20_24" },
      { label: "25-29 нас", key: "age_25_29" },
      { label: "30-34 нас", key: "age_30_34" },
      { label: "35-39 нас", key: "age_35_39" },
      { label: "40-44 нас", key: "age_40_44" },
      { label: "45-49 нас", key: "age_45_49" },
      { label: "50-54 нас", key: "age_50_54" },
      { label: "55-59 нас", key: "age_55_59" },
      { label: "60-64 нас", key: "age_60_64" },
      { label: "65+ нас", key: "age_65_plus" },
    ];

    // Create age columns with male and female counts
    const ageColumns = ageCategories.flatMap(({ label, key }) => [
      { label: `${label} Эр`, key: `male_${key}` }, // Male column
      { label: `${label} Эм`, key: `female_${key}` }, // Female column
    ]);

    // Combine static and dynamic columns
    const columns = [...staticColumns, ...ageColumns];

    // Prepare data for export
    const exportData = data.data.map((item: any) => {
      const ageData: any = {};

      // Fill age category data
      ageCategories.forEach(({ key }) => {
        if (key === "age_1") {
          ageData[`male_${key}`] = item[`male_age_0_1`] || 0;
          ageData[`female_${key}`] = item[`female_age_0_1`] || 0;
        }

        ageData[`male_${key}`] = item[`male_${key}`] || 0; // Male count for the age group
        ageData[`female_${key}`] = item[`female_${key}`] || 0; // Female count for the age group
      });

      return {
        date: item.date,
        count: item.count,
        maleCount: item.maleCount,
        femaleCount: item.femaleCount,
        firstTimeCount: item.firstTimeCount,
        reTimeCount: item.reTimeCount,
        inControlCount: item.inControlCount,
        ...ageData, // Add dynamic age category data
      };
    });

    // Prepare worksheet data
    const worksheetData = [
      columns.map((col) => col.label), // Headers
      ...exportData.map((row: any) => columns.map((col) => row[col.key] || "")), // Data rows
    ];

    // Convert the array of arrays into a worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

    // Set column widths (optional)
    const columnWidths = columns.map(() => ({ wch: 15 })); // Set default width for all columns
    worksheet["!cols"] = columnWidths;

    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, "PReportUzleg");

    // Export the workbook to a file
    XLSX.writeFile(workbook, `PReportUzleg_${dayjs().format("YYYY-MM")}.xlsx`);
  };

  if (isLoading) {
    return <Spin />;
  }

  if (isError) {
    return <Alert message="Error fetching data" type="error" />;
  }

  return (
    <Flex vertical gap={20}>
      <Title level={5}>Сар сонгоно уу</Title>
      <div>
        <DatePicker
          picker="month" // Month picker
          onChange={onMonthChange} // Handle month change
          defaultValue={dayjs(date)} // Initial selected value
          format="YYYY-MM"
        />
      </div>
      <div>
        <Title level={5}>
          {date.split("-")[0]} оны {date.split("-")[1]} сарын үзлэгийн тайлан
          мэдээ
        </Title>
        {/* <Button
          onClick={handleExport}
          type="primary"
          style={{ marginBottom: "20px" }}
        >
          Excel файл татаж авах
        </Button> */}
        <Table
          dataSource={data?.data}
          columns={columns}
          rowKey="date"
          pagination={false}
          style={{ marginTop: "20px", overflowX: "auto" }}
          scroll={{ x: "fit-content" }}
          className="table-bordered"
          tableLayout="fixed"
        />
      </div>
    </Flex>
  );
}

export default PReportUzleg;
