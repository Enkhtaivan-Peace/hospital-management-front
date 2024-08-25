import { Space, Select, SelectProps, Button, Flex, Typography } from "antd";
const { Paragraph } = Typography;
import React, { useState } from "react";
import { FileAddOutlined, PlusCircleOutlined } from "@ant-design/icons";
import DiagnoseCreateModal from "@/features/diagnose/DiagnoseCreate.modal";
import { IDiagnose } from "@/features/diagnoseEurope/_type";

function DiagnoseEuropeSelector({
  addedDiagnoses,
  closeModal,
}: {
  addedDiagnoses: IDiagnose[] | undefined;
  closeModal: () => void;
}) {
  const [showCreateDiagnoseModal, setShowCreateDiagnoseModal] = useState(false);
  const options: SelectProps["options"] = [];
  for (let i = 10; i < 36; i++) {
    options.push({
      label: i.toString(36) + i,
      value: i.toString(36) + i,
    });
  }
  const handleChange = (value: string[]) => {
    console.log(`selected ${value}`);
  };
  return (
    <Space style={{ width: "100%" }} direction="vertical">
      <Select
        mode="multiple"
        allowClear
        style={{ width: "100%" }}
        placeholder="Онош сонгоно уу"
        onChange={handleChange}
        options={options}
      />
      <Flex
        align="center"
        justify="center"
        vertical
        gap={20}
        style={{ paddingBlock: "20px" }}
      >
        <Button type="primary" icon={<FileAddOutlined />}>
          Хадгалах
        </Button>
      </Flex>
      <Flex
        align="center"
        justify="center"
        vertical
        style={{ paddingBlock: "20px" }}
      >
        <Paragraph type="warning">
          Хэрэв тухайн онош хайх хэсгээс олдохгүй байвал шинээр онош үүсгэнэ үү!
          Ингэхийн тулд Уламжлалт онош шинээр бүртгэх товчыг дарна уу!
        </Paragraph>
        <Button
          size="small"
          type="link"
          icon={<PlusCircleOutlined />}
          onClick={() => setShowCreateDiagnoseModal(true)}
        >
          Уламжлалт онош шинээр бүртгэх
        </Button>
      </Flex>
      <DiagnoseCreateModal
        open={showCreateDiagnoseModal}
        setOpen={setShowCreateDiagnoseModal}
      />
    </Space>
  );
}

export default DiagnoseEuropeSelector;
