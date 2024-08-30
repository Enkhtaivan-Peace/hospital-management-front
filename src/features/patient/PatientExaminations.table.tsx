"use client";
import React, { useState } from "react";
import { useFilterExaminations } from "../examination/examination.query";
import {
  Alert,
  Button,
  Collapse,
  CollapseProps,
  Flex,
  Tabs,
  TabsProps,
} from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import PatientExaminationEditModal from "./PatientExaminationEdit.modal";
import { IExamination } from "../examination/_types";
import HandleQueryState from "@/common/cache/HandleQueryState";
import PatientExaminationDeleteModal from "./PatientExaminationDelete.modal";

function PatientExaminationsTable({ id }: { id: number }) {
  const [showExaminationEditModal, setShowExaminationEditModal] =
    useState(false);
  const [showExaminationDeleteModal, setShowExaminationDeleteModal] =
    useState(false);
  const [selectedExamination, setSelectedExamination] =
    useState<IExamination>();
  const [examinationType, setExaminationType] = useState<string>("all");

  const { data, isLoading, isError, error } = useFilterExaminations({
    page: 1,
    limit: 100,
    items: {
      filter: {
        type: examinationType === "all" ? null : examinationType,
        patientId: id,
      },
      sort: "givenDate",
    },
  });

  const examinations = data?.data;
  const items: CollapseProps["items"] = examinations?.map((exam, idx) => ({
    key: idx,
    label:
      exam.name + " ( " + dayjs(exam.givenDate).format("YYYY-MM-DD") + " )",
    children: (
      <div>
        <Flex justify="end">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => {
              setShowExaminationEditModal(true);
              setSelectedExamination(exam);
            }}
          >
            засах
          </Button>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => {
              setShowExaminationDeleteModal(true);
              setSelectedExamination(exam);
            }}
          >
            устгах
          </Button>
        </Flex>
        <div dangerouslySetInnerHTML={{ __html: exam.desc }} />
      </div>
    ),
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
    <HandleQueryState
      data={data}
      isLoading={isLoading}
      isError={isError}
      error={error}
    >
      <Flex vertical style={{ width: "100%" }}>
        <Tabs defaultActiveKey="1" items={tabItems} onChange={onChange} />
        <PatientExaminationEditModal
          open={showExaminationEditModal}
          setOpen={setShowExaminationEditModal}
          examination={selectedExamination!}
        />
      </Flex>
      <PatientExaminationDeleteModal
        open={showExaminationDeleteModal}
        setOpen={setShowExaminationDeleteModal}
        examination={selectedExamination!}
      />
    </HandleQueryState>
  );
}

export default PatientExaminationsTable;
