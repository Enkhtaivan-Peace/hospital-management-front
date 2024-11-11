"use client";
import { Modal, Flex, Typography } from "antd";
import React, { useState } from "react";
import { IModal } from "../../diagnose/DiagnoseCreate.modal";
import { useParams } from "next/navigation";
import {
  useCreatePatientTanHistory,
  useUpdatePatientTanHistory,
} from "../patient.query";
import dynamic from "next/dynamic";
import { IPatientTanHistory } from "../_types";
import dayjs from "dayjs";

const { Text } = Typography;
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

function PatientTanHistoryAddDescModal({
  open,
  setOpen,
  tanHistory,
}: IModal & {
  tanHistory: IPatientTanHistory;
}) {
  const [convertedText, setConvertedText] = useState("");

  const updateTanHistory = useUpdatePatientTanHistory({ id: tanHistory?.id });

  const handleOk = () => {
    setOpen(false);

    updateTanHistory.mutate({
      desc: convertedText,
    });
  };

  const handleCancel = () => {
    setOpen(false);
  };

  return (
    <Modal
      title={
        <Flex gap={40}>
          <span>Тухайн танг уусантай холбоотой тайлбар нэмэх</span>
        </Flex>
      }
      open={open}
      onOk={handleOk}
      confirmLoading={false}
      onCancel={handleCancel}
      okText="Тийм"
      cancelText="Үгүй"
      centered
    >
      <Flex gap={10} vertical>
        <Flex vertical>
          <Flex gap={10}>
            <Text strong>Тангийн нэр: </Text>
            <Text>{tanHistory?.tan?.name}</Text>
          </Flex>
          <Flex gap={10}>
            <Text strong>Огноо: </Text>
            <Text>{dayjs(tanHistory?.createdAt).format("YYYY-MM-DD")}</Text>
          </Flex>
        </Flex>
        <ReactQuill
          theme="snow"
          value={convertedText}
          onChange={setConvertedText}
        />
      </Flex>
    </Modal>
  );
}

export default PatientTanHistoryAddDescModal;
