"use client";
import { IModal } from "@/features/diagnose/DiagnoseCreate.modal";
import { Modal, Typography } from "antd";
import React from "react";
import { IPatientDiagnoseHistory } from "../_types";
import { useDeleteDiagnoseHistoryById } from "./diagnoseHistory.query";
const { Text } = Typography;
function PDiagnoseHistoryDeleteModal({
  open,
  setOpen,
  diagnoseHistory,
}: IModal & { diagnoseHistory: IPatientDiagnoseHistory | undefined }) {
  const deletePatientDiagnoseHistory = useDeleteDiagnoseHistoryById({
    id: diagnoseHistory?.id!,
  });
  const handleOk = () => {
    deletePatientDiagnoseHistory.mutate();
    setOpen(false);
  };

  const handleCancel = () => {
    setOpen(false);
  };

  return (
    <Modal
      title="Оношийн түүх хасах"
      open={open}
      onOk={handleOk}
      confirmLoading={false}
      onCancel={handleCancel}
      okText="Тийм"
      cancelText="Үгүй"
      okButtonProps={{ danger: true }}
    >
      <Text>
        {/* <strong> "{diagnoseHistory?.diagnose.name.toUpperCase()}"</strong>{" "} */}
        Үйлчлүүлэгчээс оношийн түүхийг хасах гэж байна?
      </Text>
    </Modal>
  );
}

export default PDiagnoseHistoryDeleteModal;
