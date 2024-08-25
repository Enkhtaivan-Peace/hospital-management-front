import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Button, Modal, Spin, Alert, Card, Table } from "antd";
import { diagnoseEuropeService } from "./diagnoseEurope.service";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { IModal } from "../diagnose/DiagnoseCreate.modal";
import dayjs from "dayjs";
import { IDiagnose } from "./_type";

function DiagnoseEuropeDetailModal({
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
    queryKey: ["diagnoseEuropeDetail", { id }],
    queryFn: async () => {
      const res = await diagnoseEuropeService.fetchDiagnoseById({ id });
      return res;
    },
  });

  const handleClose = () => {
    setOpen(false); // Close the modal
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
      title="Европ оношийн дэлгэрэнгүй"
      open={open}
      onCancel={handleClose}
      footer={[
        <Button key="back" onClick={handleClose}>
          Хаах
        </Button>,
      ]}
      width={800} // Set the width of the modal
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
        </Card>
      </HandleQueryState>
    </Modal>
  );
}

export default DiagnoseEuropeDetailModal;
