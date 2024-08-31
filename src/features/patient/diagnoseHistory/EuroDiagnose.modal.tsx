import { IModal } from "@/features/diagnose/DiagnoseCreate.modal";
import { Modal } from "antd";
import React, { useState } from "react";
import EuroDiagnoseSelector from "./EuroDiagnoseSelector";
import { useUpdatePatientDiagnoseHistory } from "./diagnoseHistory.query";
import { IPatientDiagnoseHistory } from "../_types";

function EuroDiagnoseModal({
  open,
  setOpen,
  diagnoseHistory,
}: IModal & { diagnoseHistory: IPatientDiagnoseHistory }) {
  const [selectedDiagnoseEuroId, setSelectedDiagnoseEuroId] =
    useState<number>(1);

  const updatePatientDiagnoseHistory = useUpdatePatientDiagnoseHistory({
    id: diagnoseHistory?.id,
    isListFetch: true,
  });

  const handleOk = () => {
    updatePatientDiagnoseHistory.mutate({
      diagnoseEuropeId: selectedDiagnoseEuroId,
    });
    setOpen(false);
  };

  const handleCancel = () => {
    setOpen(false);
  };
  return (
    <Modal
      title={<span>Оношийн түүх рүү европ онош нэмэх</span>}
      open={open}
      onOk={handleOk}
      confirmLoading={false}
      onCancel={handleCancel}
      okText="Тийм"
      cancelText="Үгүй"
      width={650}
      centered
    >
      <EuroDiagnoseSelector
        setSelectedDiagnoseEuroId={setSelectedDiagnoseEuroId}
      />
    </Modal>
  );
}

export default EuroDiagnoseModal;
