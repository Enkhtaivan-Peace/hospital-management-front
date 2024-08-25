"use client";
import { Space, Select, SelectProps, Button, Flex, Typography } from "antd";
const { Paragraph } = Typography;
import React, { useState } from "react";
import { FileAddOutlined, PlusCircleOutlined } from "@ant-design/icons";
import DiagnoseCreateModal from "@/features/diagnose/DiagnoseCreate.modal";
import { IDiagnose } from "@/features/diagnose/_type";
import { displayJson } from "@/common/utils";
import { useDiagnoses } from "@/features/diagnose/diagnose.query";
import { useQuery } from "@tanstack/react-query";
import { diagnoseService } from "@/features/diagnose/diagnose.service";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { useParams } from "next/navigation";
import { useAddPatientDiagnose } from "../patient.query";
function DiagnoseSelector({
  addedDiagnoses,
  closeModal,
}: {
  addedDiagnoses: IDiagnose[] | undefined;
  closeModal: () => void;
}) {
  const params = useParams();
  const patientId = +params.id;

  const {
    data: diagnosesRes,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["diagnoses", {}],
    queryFn: async () => {
      const res = await diagnoseService.fetchDiagnoses({});
      return res;
    },
  });

  const possibleSelectDiagnoses =
    diagnosesRes?.data?.filter(
      (diagnose) =>
        !addedDiagnoses?.some(
          (addedDiagnose) => addedDiagnose?.id === diagnose?.id
        )
    ) || [];
  const options: SelectProps["options"] = [];
  for (const diagnose of possibleSelectDiagnoses!) {
    options.push({
      label: diagnose.name,
      value: diagnose.id,
    });
  }

  const [showCreateDiagnoseModal, setShowCreateDiagnoseModal] = useState(false);
  const [selectedDiagnoseIds, setSelectedDiagnoseIds] = useState<Array<number>>(
    []
  );

  const handleChange = (value: string[]) => {
    const numericIds = value.map(Number);
    setSelectedDiagnoseIds(numericIds);
  };

  const addPatientDiagnose = useAddPatientDiagnose({ patientId: patientId });
  const handleAddPatientDiagnoses = () => {
    if (selectedDiagnoseIds.length === 0) return;
    selectedDiagnoseIds.map((id) =>
      addPatientDiagnose.mutate({
        patientId,
        diagnoseId: id,
      })
    );
    closeModal();
  };
  return (
    <HandleQueryState
      data={diagnosesRes?.data}
      isLoading={isLoading}
      isError={isError}
      error={error}
    >
      <Space style={{ width: "100%" }} direction="vertical">
        {/* {displayJson(addedDiagnoses)} */}
        {/* {displayJson(diagnosesRes?.data)} */}
        {/* {displayJson(possibleSelectDiagnoses)} */}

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
          <Button
            type="primary"
            icon={<FileAddOutlined />}
            onClick={handleAddPatientDiagnoses}
          >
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
            Хэрэв тухайн онош хайх хэсгээс олдохгүй байвал шинээр онош үүсгэнэ
            үү! Ингэхийн тулд Уламжлалт онош шинээр бүртгэх товчыг дарна уу!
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
    </HandleQueryState>
  );
}

export default DiagnoseSelector;
