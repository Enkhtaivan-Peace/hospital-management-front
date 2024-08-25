"use client";
import {
  Button,
  Modal,
  Select,
  SelectProps,
  Space,
  Tabs,
  TabsProps,
} from "antd";
import React from "react";
import { IModal } from "../../diagnose/DiagnoseCreate.modal";
import DiagnoseSelector from "./DiagnoseSelector";
import DiagnoseEuropeSelector from "./DiagnoseEuropeSelector";
import { IDiagnose } from "@/features/diagnose/_type";
import { useQuery } from "@tanstack/react-query";
import { diagnoseService } from "@/features/diagnose/diagnose.service";

function AddDiagnoseToPatientModal(
  props: IModal & {
    addedDiagnoses:
      | {
          mainDiagnoses: IDiagnose[];
          europeDiagnoses: IDiagnose[];
        }
      | undefined;
  }
) {
  const { open, setOpen, addedDiagnoses } = props;

  const handleOk = () => {};

  const handleCancel = () => {
    setOpen(false);
  };

  const onChange = (key: string) => {
    console.log(key);
  };
  const items: TabsProps["items"] = [
    {
      key: "1",
      label: "Уламжлалт онош",
      children: (
        <DiagnoseSelector
          addedDiagnoses={addedDiagnoses?.mainDiagnoses}
          closeModal={handleCancel}
        />
      ),
    },
    {
      key: "2",
      label: "Европ онош",
      children: (
        <DiagnoseEuropeSelector
          addedDiagnoses={addedDiagnoses?.europeDiagnoses}
          closeModal={handleCancel}
        />
      ),
    },
  ];
  return (
    <Modal
      title="Энэ үйлчлүүлэгч рүү онош нэмэх"
      open={open}
      onOk={handleOk}
      confirmLoading={false}
      onCancel={handleCancel}
      okText="Хадгалах"
      cancelText="Болих"
      footer={[
        <Button key="back" onClick={handleCancel}>
          Хаах
        </Button>,
      ]}
    >
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </Modal>
  );
}

export default AddDiagnoseToPatientModal;
