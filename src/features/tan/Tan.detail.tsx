import React, { useState } from "react";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { Card, Space, Button, Table, Flex, Popconfirm } from "antd";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { diagnoseService } from "@/features/diagnose/diagnose.service";
import dayjs from "dayjs";
import { EditOutlined, DeleteOutlined, UndoOutlined } from "@ant-design/icons";
import TanDeleteModal from "./TanDelete.Modal";
import { useTanById } from "./tan.query";
import { ITan } from "./_type";

export interface IDiagnoseDetailProps {
  id: number;
  isShowDiagnoseDetailPatients: boolean;
  setIsShowDiagnoseDetailPatients: React.Dispatch<
    React.SetStateAction<boolean>
  >;
}

function TanDetail({
  id,
  isShowDiagnoseDetailPatients,
  setIsShowDiagnoseDetailPatients,
}: IDiagnoseDetailProps) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const showModal = () => {
    setOpen(true);
  };

  const { data, isLoading, isError, error } = useTanById(id);

  const columns = [
    {
      title: "Талбар",
      dataIndex: "label",
      key: "label",
      width: "15%",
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
      label: "Нэр",
      value: data?.data?.name || "",
    },
    {
      key: "2",
      label: "Тайлбар",
      value: data?.data?.desc || "",
    },
    {
      key: "3",
      label: "Үүсгэсэн огноо",
      value: dayjs(data?.data?.createdAt).format("YYYY-MM-DD"),
    },
    {
      key: "4",
      label: "Өөрчлөлт хийсэн огноо",
      value: dayjs(data?.data?.updatedAt).format("YYYY-MM-DD"),
    },
  ];

  return (
    <HandleQueryState
      data={data?.data}
      msg={data?.message}
      isLoading={isLoading}
      isError={isError}
      error={error}
    >
      <Card
        title={`Уламжлалт оношийн дэлгэрэнгүй`}
        extra={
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
              onClick={() => router.push(`/admin/diagnose/${id}/edit`)}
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
        <Space
          direction="vertical"
          size="middle"
          style={{ display: "flex", marginTop: "16px" }}
        >
          <Button
            type="primary"
            onClick={() => {
              setIsShowDiagnoseDetailPatients((prev) => !prev);
            }}
          >
            {`Ийм оноштой үйлчлүүлэгчдийг ${
              isShowDiagnoseDetailPatients ? "нуух" : "харах"
            }`}
          </Button>
        </Space>
      </Card>
      <TanDeleteModal open={open} setOpen={setOpen} tan={data?.data} />
    </HandleQueryState>
  );
}

export default TanDetail;
