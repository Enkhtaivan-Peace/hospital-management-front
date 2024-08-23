"use client";
import React, { useState } from "react";
import { usePatientById } from "@/features/patient/patient.query";
import { useRouter } from "next/navigation";
import {
  Spin,
  Alert,
  Button,
  Card,
  Flex,
  Space,
  Table,
  Typography,
} from "antd";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { EditOutlined, DeleteOutlined, UndoOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import ExaminationCreateModal from "../examination/ExaminationCreate.modal";
import PatientExaminationsTable from "./PatientExaminations.table";
const { Title } = Typography;
function PatientDetail({
  id,
  isHideControls,
  title,
}: {
  id: number;
  isHideControls?: boolean;
  title?: string;
}) {
  const router = useRouter();
  const { data, error, isLoading, isError } = usePatientById(id);
  const patient = data?.data;
  const [open, setOpen] = useState(false);
  const [openExaminiationCreate, setOpenExaminationCreate] = useState(false);

  const showModal = () => {
    setOpen(true);
  };

  const columns = [
    {
      title: "Талбар",
      dataIndex: "label",
      key: "label",
      width: "18%",
      render: (text: string) => <strong>{text}:</strong>,
    },
    {
      title: "Мэдээлэл",
      dataIndex: "value",
      key: "value",
      render: (text: string) => (
        <div dangerouslySetInnerHTML={{ __html: text }} />
      ),
    },
  ];

  const dataSource = [
    {
      key: "1",
      label: "Овог / нэр",
      value: patient?.name,
    },
    {
      key: "2",
      label: "Регистер",
      value: patient?.registerNumber,
    },
    {
      key: "3",
      label: "Нас / Хүйс",
      value: `${patient?.age} настай, ${
        patient?.gender ? "эрэгтэй" : "эмэгтэй"
      }`,
    },
    {
      key: "4",
      label: "Утас",
      value: patient?.phone || "байхгүй",
    },
    {
      key: "5",
      label: "Хаяг",
      value: patient?.address,
    },
    {
      key: "6",
      label: "Тайлбар",
      value: patient?.desc || "байхгүй",
    },
    {
      key: "7",
      label: "Үүсгэсэн огноо",
      value: dayjs(patient?.createdAt).format("YYYY-MM-DD"),
    },
    {
      key: "8",
      label: "Өөрчлөлт хийсэн огноо",
      value: dayjs(patient?.updatedAt).format("YYYY-MM-DD"),
    },
  ];
  return (
    <HandleQueryState
      data={patient}
      msg={data?.message}
      isLoading={isLoading}
      isError={isError}
      error={error}
    >
      <Card
        title={title || "Үйлчлүүлэгчийн дэлгэрэнгүй"}
        extra={
          !isHideControls && (
            <Flex gap={"small"}>
              <Button
                danger
                type="primary"
                onClick={showModal}
                icon={<DeleteOutlined />}
              >
                устгах
              </Button>

              <Button
                type="primary"
                onClick={() => router.push(`/admin/patients/${id}/edit`)}
                icon={<EditOutlined />}
              >
                засах
              </Button>
              <Button
                type="default"
                onClick={() => router.back()}
                icon={<UndoOutlined />}
              >
                буцах
              </Button>
            </Flex>
          )
        }
      >
        <Table
          columns={columns}
          dataSource={dataSource}
          pagination={false}
          showHeader={false}
          bordered
          locale={{
            emptyText: "Өгөгдөл байхгүй!",
          }}
        />
        <Flex gap={10} justify="end" style={{ marginTop: "16px" }}>
          <Button type="primary" onClick={() => setOpenExaminationCreate(true)}>
            Шинжилгээ нэмэх
          </Button>
          <Button type="primary" onClick={() => {}}>
            Онош нэмэх
          </Button>
        </Flex>
      </Card>
      <Card style={{ marginTop: "20px" }}>
        <Flex align="start">
          <Title level={5}>Шинжилгээнүүд:</Title>
        </Flex>
        <PatientExaminationsTable id={id} />
      </Card>
      <ExaminationCreateModal
        open={openExaminiationCreate}
        setOpen={setOpenExaminationCreate}
        chosenPatient={patient!}
        fromPatientDetail
      />
    </HandleQueryState>
  );
}

export default PatientDetail;
