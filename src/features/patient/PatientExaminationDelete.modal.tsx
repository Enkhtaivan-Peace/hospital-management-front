"use client";
import React from "react";
import { IModal } from "../diagnose/DiagnoseCreate.modal";
import { message, Modal, Typography } from "antd";
import { IExamination } from "../examination/_types";
import { useMutation } from "@tanstack/react-query";
import { examinationService } from "../examination/examination.service";
import { queryClient } from "@/common/cache/ReactQuery";
const { Text } = Typography;
function PatientExaminationDeleteModal({
  open,
  setOpen,
  examination,
}: IModal & { examination: IExamination }) {
  const deleteExamination = useMutation({
    mutationFn: () => {
      return examinationService.deleteExamination(examination?.id!);
    },
    onSuccess: (data) => {
      message.success("Шинжилгээ устгагдлаа");
      queryClient.invalidateQueries({ queryKey: ["patient-examinations"] });
      setOpen(false);
    },
    onError: () => {
      message.error("Шинжилгээ устгахад алдаа гарлаа!");
    },
  });
  const handleOk = () => {
    deleteExamination.mutate();
  };

  const handleCancel = () => {
    setOpen(false);
  };

  return (
    <Modal
      title="Шинжилгээ устгах"
      open={open}
      onOk={handleOk}
      confirmLoading={false}
      onCancel={handleCancel}
      okText="Тийм"
      cancelText="Үгүй"
      centered
      okButtonProps={{ danger: true }}
    >
      <Text>
        Энэ үйлчлүүлэгч дээр бүртгэгдсэн{" "}
        <strong>"{examination?.name.toUpperCase()}"</strong>
        нэртэй шинжилгээг устгах уу?
      </Text>
    </Modal>
  );
}

export default PatientExaminationDeleteModal;
