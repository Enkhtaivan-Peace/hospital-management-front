import React from "react";
import { Button, Modal, Spin, Alert, Card, Table } from "antd";
import dayjs from "dayjs";
import { IModal } from "../../diagnose/DiagnoseCreate.modal";
import { IPatientDiagnoseHistory, IPatientTanHistory } from "../_types";

function PatientDiagnoseHistoryDetailModal({
  open,
  setOpen,
  tan,
}: IModal & { id?: number | null; tan: IPatientDiagnoseHistory | undefined }) {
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
      label: "уламжлалт онош",
      value: tan?.diagnose?.name || "Мэдээлэл байхгүй",
    },
    {
      key: "2",
      label: "европ онош",
      value: tan?.diagnoseEurope.name || "",
    },
    {
      key: "3",
      label: "Тайлбар",
      value: tan?.desc || "",
    },
    {
      key: "4",
      label: "Үүсгэсэн огноо",
      value: dayjs(tan?.createdAt).format("YYYY-MM-DD"),
    },
    {
      key: "5",
      label: "Өөрчлөлт хийсэн огноо",
      value: dayjs(tan?.updatedAt).format("YYYY-MM-DD"),
    },
  ];

  return (
    <Modal
      title="Үйлчлүүлэгчийн оношийн дэлгэрэнгүй"
      open={open}
      onCancel={handleClose}
      footer={[
        <Button key="back" onClick={handleClose}>
          Хаах
        </Button>,
      ]}
      width={800}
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
          scroll={{ x: "fit-content" }}
        />
      </Card>
    </Modal>
  );
}

export default PatientDiagnoseHistoryDetailModal;
