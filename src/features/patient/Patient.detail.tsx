"use client";
import React, { useEffect, useState } from "react";
import { usePatientById } from "@/features/patient/patient.query";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Card, Divider, Flex, Table, Typography } from "antd";
import HandleQueryState from "@/common/cache/HandleQueryState";
import {
  EditOutlined,
  DeleteOutlined,
  UndoOutlined,
  FileDoneOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import ExaminationCreateModal from "../examination/ExaminationCreate.modal";
import PatientExaminationsTable from "./PatientExaminations.table";
import PatientDiagnoses from "./PatientDiagnoses";
import PatientInControl from "./PatientInControl";
import PatientTanHistories from "./tanHistory/PatientTanHistories";
import PatientTanHistoryAddModal from "./tanHistory/PatientTanHistoryAdd.modal";
import PatientDiagnoseHistory from "./diagnoseHistory/PatientDiagnoseHistory";
import PatientDiagnoseHistoryAddModal from "./diagnoseHistory/PatientDiagnoseHistoryAdd.modal";
import PatientTanHistoriesAddModal from "./tanHistory/patientTanHistoriesAddModal/PatientTanHistoriesAdd.modal";
import { useQueryClient } from "@tanstack/react-query";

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
  const searchParams = useSearchParams();
  const from = searchParams.get("from");
  // const queryClient = useQueryClient();
  // const patientDetailCache: any = queryClient.getQueryData([
  //   `patient-detail-${id}`,
  // ]);
  // const [cacheData, setCacheData] = useState(patientDetailCache);

  const { data, error, isLoading, isError } = usePatientById(id);
  const patient = data?.data;
  const [open, setOpen] = useState(false);
  const [openExaminiationCreate, setOpenExaminationCreate] = useState(false);
  const [openTanHistoryCreate, setOpenTanHistoryCreate] = useState(false);
  const [openTanHistoriesCreate, setOpenTanHistoriesCreate] = useState(false);
  const [openDiagnoseHistoryCreate, setOpenDiagnoseHistoryCreate] =
    useState(false);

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
      render: (text: string, record: any) =>
        text ? (
          <div dangerouslySetInnerHTML={{ __html: text }} />
        ) : (
          record.render(text)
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
    {
      key: "9",
      label: "Хяналтад авсан эсэх",
      render: (text: string) => {
        return <PatientInControl id={id} isInControl={patient?.isInControl!} />;
      },
    },
    // {
    //   key: "10",
    //   label: "Онош",
    //   render: (text: string) => {
    //     return <PatientDiagnoses id={id} />;
    //   },
    // },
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
                disabled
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
              {from === "patientAdd" ? (
                <Button
                  type="primary"
                  style={{ backgroundColor: "green" }}
                  onClick={() => router.push("/admin/patients")}
                  icon={<FileDoneOutlined />}
                >
                  болсон
                </Button>
              ) : (
                <Button
                  type="default"
                  onClick={() => router.back()}
                  icon={<UndoOutlined />}
                >
                  буцах
                </Button>
              )}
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
          scroll={{ x: "fit-content" }}
        />
      </Card>
      <Card style={{ marginTop: "20px" }}>
        <Flex gap={80}>
          <Flex align="start" gap={10} vertical>
            <Title level={5}>Оношийн түүх:</Title>
            <Button
              type="primary"
              size="small"
              onClick={() => setOpenDiagnoseHistoryCreate(true)}
            >
              Оношийн түүх нэмэх
            </Button>
          </Flex>
          <PatientDiagnoseHistory />
        </Flex>
      </Card>
      <Card style={{ marginTop: "20px" }}>
        <Flex gap={80}>
          <Flex align="start" gap={10} vertical>
            <Title level={5}>Тангийн түүх:</Title>
            <Button
              type="primary"
              size="small"
              onClick={() => setOpenTanHistoriesCreate(true)}
            >
              Тангийн түүх нэмэх
            </Button>
          </Flex>
          <PatientTanHistories />
        </Flex>
      </Card>
      <Card style={{ marginTop: "20px" }}>
        <Flex gap={80}>
          <Flex align="start" gap={10} vertical>
            <Title level={5}>Шинжилгээнүүд:</Title>
            <Button
              type="primary"
              size="small"
              onClick={() => setOpenExaminationCreate(true)}
            >
              Шинжилгээ нэмэх
            </Button>
          </Flex>
          <PatientExaminationsTable id={id} />
        </Flex>
      </Card>
      <Card style={{ marginTop: "20px" }}>
        <Flex justify="end">
          {from === "patientAdd" && (
            <Button
              type="primary"
              style={{ backgroundColor: "green" }}
              onClick={() => router.push("/admin/patients")}
              icon={<FileDoneOutlined />}
            >
              болсон
            </Button>
          )}
        </Flex>
      </Card>
      <ExaminationCreateModal
        open={openExaminiationCreate}
        setOpen={setOpenExaminationCreate}
        chosenPatient={patient!}
        fromPatientDetail
      />
      {/* <PatientTanHistoryAddModal
        open={openTanHistoryCreate}
        setOpen={setOpenTanHistoryCreate}
      /> */}
      <PatientTanHistoriesAddModal
        open={openTanHistoriesCreate}
        setOpen={setOpenTanHistoriesCreate}
        patient={patient}
      />
      <PatientDiagnoseHistoryAddModal
        open={openDiagnoseHistoryCreate}
        setOpen={setOpenDiagnoseHistoryCreate}
        patient={patient}
      />
    </HandleQueryState>
  );
}

export default PatientDetail;
