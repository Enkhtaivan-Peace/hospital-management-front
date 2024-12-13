"use client";
import HandleQueryState from "@/common/cache/HandleQueryState";
import {
  useDeleteExamination,
  useExaminationById,
} from "@/features/examination/examination.query";
import { Button, Card, Flex, Popconfirm, Space, Table } from "antd";
import { NextPage } from "next";
import router from "next/router";
import React from "react";
import { EditOutlined, DeleteOutlined, UndoOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import PatientDetail from "@/features/patient/Patient.detail";
import { PatientProvider } from "@/features/patient/patient.context";

const ExaminationDetailPage: NextPage = ({ params }: any) => {
  const { id } = params;
  const { data, error, isLoading, isError } = useExaminationById(id);
  const router = useRouter();
  const columns = [
    {
      title: "Талбар",
      dataIndex: "label",
      key: "label",
      width: "20%",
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
      label: "Шинжилгээ нэр",
      value: data?.data?.name,
    },
    {
      key: "2",
      label: "Шинжилгээ төрөл",
      value: data?.data?.type,
    },
    {
      key: "3",
      label: "Шинжилгээ тайлбар",
      value: data?.data?.desc,
    },
    {
      key: "4",
      label: "Шинжилгээ өгсөн огноо",
      value: dayjs(data?.data?.givenDate).format("YYYY-MM-DD"),
    },
    {
      key: "5",
      label: "Шинжилгээ бүртгэсэн огноо",
      value: dayjs(data?.data?.createdAt).format("YYYY-MM-DD"),
    },
  ];
  const deleteExamination = useDeleteExamination(id);
  const handleDeleteExamination = () => {
    deleteExamination.mutate();
  };

  return (
    <PatientProvider>
      <HandleQueryState
        data={data?.data}
        isLoading={isLoading}
        isError={isError}
        error={error}
      >
        <Flex gap={10} style={{ flexDirection: "column" }}>
          <Card
            title={`Шинжилгээний дэлгэрэнгүй`}
            extra={
              <Flex gap={"small"}>
                <Popconfirm
                  title="Энэ шинжилгээг устгахдаа итгэлтэй байна уу?"
                  onConfirm={handleDeleteExamination}
                  okText="тийм"
                  cancelText="үгүй"
                >
                  <Button danger type="primary" icon={<DeleteOutlined />}>
                    Шинжилгээ устгах
                  </Button>
                </Popconfirm>

                <Button
                  type="primary"
                  onClick={() => router.push(`/admin/examinations/${id}/edit`)}
                  icon={<EditOutlined />}
                >
                  Шинжилгээ засах
                </Button>
                <Button
                  type="default"
                  onClick={() => router.back()}
                  icon={<UndoOutlined />}
                >
                  буцах
                </Button>
              </Flex>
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
          <PatientDetail
            id={data?.data?.patientId!}
            title="Энэ шинжилгээнд хамаарах үйлчлүүлэгчийн дэлгэрэнгүй"
            isHideControls
          />
        </Flex>
      </HandleQueryState>
    </PatientProvider>
  );
};

export default ExaminationDetailPage;
