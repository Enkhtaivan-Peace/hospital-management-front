"use client";
import { Flex, Modal, Typography } from "antd";
import React from "react";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import { IModal } from "./TanCreate.modal";
import { useDeleteTan } from "./tan.query";
import { ITan } from "./_type";

function TanDeleteModal({
  open,
  setOpen,
  tan,
}: IModal & { id?: number | null; tan: ITan | undefined }) {
  const deleteTan = useDeleteTan({
    id: +tan?.id!,
    callback: () => setOpen(false),
  });

  const handleOk = () => {
    deleteTan.mutate();
  };

  const handleCancel = () => {
    setOpen(false);
  };
  return (
    <Modal
      title="Тан устгах"
      open={open}
      onOk={handleOk}
      confirmLoading={false}
      onCancel={handleCancel}
      okText="Тийм"
      cancelText="Үгүй"
      okButtonProps={{ danger: true }}
    >
      <Flex align="center" gap={10}>
        <ExclamationCircleOutlined
          style={{ color: "#faad14", fontSize: "24px" }}
        />
        <Flex vertical gap={5}>
          <Typography.Text type="danger">
            <strong>"{tan?.name.toUpperCase()}"</strong> нэртэй танг устгахдаа
            итгэлтэй байна уу?
          </Typography.Text>
        </Flex>
      </Flex>
    </Modal>
  );
}

export default TanDeleteModal;
