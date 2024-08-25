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

function AddDiagnoseToPatientModal({ open, setOpen }: IModal) {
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
      children: <DiagnoseSelector />,
    },
    {
      key: "2",
      label: "Европ онош",
      children: <DiagnoseEuropeSelector />,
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
