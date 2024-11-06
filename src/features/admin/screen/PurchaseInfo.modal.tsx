import { IModal } from "@/features/diagnose/DiagnoseCreate.modal";
import React from "react";
import PurchaseInfo from "./PurchaseInfo";
import { Modal } from "antd";

function PurchaseInfoModal({ open, setOpen }: IModal) {
  const handleOk = () => {
    setOpen(false);
  };
  const handleCancel = () => {
    setOpen(false);
  };
  return (
    <Modal
      title="Анхаар"
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      footer={null}
      centered
      width={800}
    >
      <PurchaseInfo />
    </Modal>
  );
}

export default PurchaseInfoModal;
