import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Button, Modal, Spin, Alert, Card, Table } from "antd";
import { diagnoseService } from "./diagnose.service";
import { IDiagnoseDetailProps } from "./Diagnose.detail";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { IModal } from "./DiagnoseCreate.modal";
import dayjs from "dayjs";

function DiagnoseDetailModal({
  open,
  setOpen,
  id,
}: IModal & { id: number | null }) {
  if (!id) {
    return null;
  }
  const {
    data: diagnoseData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["diagnoseDetail", { id }],
    queryFn: async () => {
      const res = await diagnoseService.fetchDiagnoseById({ id });
      return res;
    },
  });

  const handleClose = () => {
    setOpen(false);
  };

  const columns = [
    {
      title: "Талбар",
      dataIndex: "label",
      key: "label",
      width: "28%",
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
      value: diagnoseData?.data?.name || "",
    },
    {
      key: "2",
      label: "Тайлбар",
      value: diagnoseData?.data?.description || "",
    },
    {
      key: "3",
      label: "Үүсгэсэн огноо",
      value: dayjs(diagnoseData?.data?.createdAt).format("YYYY-MM-DD"),
    },
    {
      key: "4",
      label: "Өөрчлөлт хийсэн огноо",
      value: dayjs(diagnoseData?.data?.updatedAt).format("YYYY-MM-DD"),
    },
  ];

  return (
    <Modal
      title="Уламжлалт оношийн дэлгэрэнгүй"
      open={open}
      onCancel={handleClose}
      footer={[
        <Button key="back" onClick={handleClose}>
          Хаах
        </Button>,
      ]}
      width={800}
    >
      <HandleQueryState
        data={diagnoseData?.data}
        msg={diagnoseData?.message}
        isLoading={isLoading}
        isError={isError}
        error={error}
      >
        <Card>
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
          {/* <p>Нэр: {diagnoseData?.data?.name}</p>
          <p>Тайлбар: {diagnoseData?.data?.description}</p>
          <p>Үүсгэсэн огноо: {diagnoseData?.data?.createdAt}</p>
          <p>Өөрчлөлт хийсэн огноо: {diagnoseData?.data?.updatedAt}</p> */}
        </Card>
      </HandleQueryState>
    </Modal>
  );
}

export default DiagnoseDetailModal;
