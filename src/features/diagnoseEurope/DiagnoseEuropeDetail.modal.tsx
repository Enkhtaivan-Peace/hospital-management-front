import React from "react";
import { Button, Modal, Spin, Alert, Card, Table } from "antd";
import { IModal } from "../diagnose/DiagnoseCreate.modal";
import dayjs from "dayjs";
import { IDiagnose } from "./_type";

function DiagnoseEuropeDetailModal({
  open,
  setOpen,
  diagnose,
}: IModal & { id?: number | null; diagnose: IDiagnose | undefined }) {
  // if (!id) {
  //   return null;
  // }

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
      value: diagnose?.name || "",
    },
    {
      key: "2",
      label: "Тайлбар",
      value: diagnose?.description || "",
    },
    {
      key: "3",
      label: "Үүсгэсэн огноо",
      value: dayjs(diagnose?.createdAt).format("YYYY-MM-DD"),
    },
    {
      key: "4",
      label: "Өөрчлөлт хийсэн огноо",
      value: dayjs(diagnose?.updatedAt).format("YYYY-MM-DD"),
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

export default DiagnoseEuropeDetailModal;
