"use client";
import { queryClient } from "@/common/cache/ReactQuery";
import { IDiagnose } from "@/features/diagnose/_type";
import { IModal } from "@/features/diagnose/DiagnoseCreate.modal";
import { Modal, Typography } from "antd";
import React from "react";
import { IPatient } from "../_types";
import { IRes } from "@/common/axios/axios.service";
import { useParams } from "next/navigation";
import {
  useDeleteDiagnosePatient,
  useDeleteEuropeDiagnosePatient,
} from "../patient.query";
const { Text } = Typography;
function PatientEuropeDiagnoseDeleteModal({
  open,
  setOpen,
  diagnose,
}: IModal & { diagnose: IDiagnose | undefined }) {
  const { id } = useParams();
  const cachedPatient: IRes<IPatient> | undefined = queryClient.getQueryData([
    "patient-detail-" + id,
    { id },
  ]);

  console.log("diagnose", diagnose);

  const deletePatientDiagnose = useDeleteEuropeDiagnosePatient({
    patientId: +id,
    diagnoseEuropeId: diagnose?.id!,
  });
  const handleOk = () => {
    deletePatientDiagnose.mutate();
    setOpen(false);
  };

  const handleCancel = () => {
    setOpen(false);
  };

  return (
    <Modal
      title="Европ Онош хасах"
      open={open}
      onOk={handleOk}
      confirmLoading={false}
      onCancel={handleCancel}
      okText="Тийм"
      cancelText="Үгүй"
      okButtonProps={{ danger: true }}
    >
      <Text>
        {cachedPatient?.data?.name} - аас
        <strong> "{diagnose?.name?.toUpperCase()}"</strong> оношийг хасах гэж
        байна?
      </Text>
    </Modal>
  );
}

export default PatientEuropeDiagnoseDeleteModal;
