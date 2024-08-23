import React, { useState } from "react";
import { useFilterExaminations } from "../examination/examination.query";
import { Alert, Collapse, CollapseProps, Tabs, TabsProps } from "antd";
import { IExamination } from "../examination/_types";
import dayjs from "dayjs";

function PatientExaminationsTable({ id }: { id: number }) {
  const [examinationType, setExaminationType] = useState<string>("all");
  const { data, isLoading, isError, error } = useFilterExaminations({
    page: 1,
    limit: 100,
    items: {
      filter: {
        type: examinationType === "all" ? null : examinationType,
        patientId: id,
      },
    },
  });

  const examinations = data?.data;
  const items: CollapseProps["items"] = examinations?.map((exam, idx) => ({
    key: idx,
    label:
      exam.name + " ( " + dayjs(exam.givenDate).format("YYYY-MM-DD") + " )",
    children: <div dangerouslySetInnerHTML={{ __html: exam.desc }} />,
  }));

  const tabItems: TabsProps["items"] = [
    {
      key: "1",
      label: "Бүгд",
      children:
        items?.length! > 0 ? (
          <Collapse accordion items={items} />
        ) : (
          <Alert message="Өгөгдөл байхгүй" type="info" showIcon />
        ),
    },
    {
      key: "2",
      label: "Эсийн",
      children:
        items?.length! > 0 ? (
          <Collapse accordion items={items} />
        ) : (
          <Alert message="Өгөгдөл байхгүй" type="info" showIcon />
        ),
    },
    {
      key: "3",
      label: "Багажийн",
      children:
        items?.length! > 0 ? (
          <Collapse accordion items={items} />
        ) : (
          <Alert message="Өгөгдөл байхгүй" type="info" showIcon />
        ),
    },
    {
      key: "4",
      label: "Лабораторын",
      children:
        items?.length! > 0 ? (
          <Collapse accordion items={items} />
        ) : (
          <Alert message="Өгөгдөл байхгүй" type="info" showIcon />
        ),
    },
  ];
  const onChange = (key: string) => {
    console.log(key);
    switch (key) {
      case "1":
        setExaminationType("all");
        break;
      case "2":
        setExaminationType("эсийн");
        break;
      case "3":
        setExaminationType("багажийн");
        break;
      case "4":
        setExaminationType("лабораторын");
        break;
      default:
        return;
    }
  };
  return (
    <div>
      <Tabs defaultActiveKey="1" items={tabItems} onChange={onChange} />
      {/* <Collapse accordion items={items} /> */}
    </div>
  );
}

export default PatientExaminationsTable;
