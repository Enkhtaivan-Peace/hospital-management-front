"use client";
import { Space, Select, SelectProps, Button, Flex, Typography } from "antd";
const { Paragraph } = Typography;
import React, { useState } from "react";
import { FileAddOutlined, PlusCircleOutlined } from "@ant-design/icons";
import DiagnoseCreateModal from "@/features/diagnose/DiagnoseCreate.modal";
import { IDiagnose } from "@/features/diagnoseEurope/_type";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { diagnoseEuropeService } from "@/features/diagnoseEurope/diagnoseEurope.service";
import { useAddPatientEuropeDiagnose } from "../patient.query";
import HandleQueryState from "@/common/cache/HandleQueryState";
import DiagnoseEuropeCreateModal from "@/features/diagnoseEurope/DiagnoseEuropeCreate.modal";

function DiagnoseEuropeSelector({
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
    queryKey: ["diagnosesEurope", {}],
    queryFn: async () => {
      const res = await diagnoseEuropeService.fetchDiagnoses({});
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

  const addPatientEuropeDiagnose = useAddPatientEuropeDiagnose();
  const handleAddPatientDiagnoses = () => {
    if (selectedDiagnoseIds.length === 0) return;
    selectedDiagnoseIds.map((id) =>
      addPatientEuropeDiagnose.mutate({
        patientId,
        diagnoseEuropeId: id,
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
            Европ онош шинээр бүртгэх
          </Button>
        </Flex>
        <DiagnoseEuropeCreateModal
          open={showCreateDiagnoseModal}
          setOpen={setShowCreateDiagnoseModal}
        />
      </Space>
    </HandleQueryState>
  );
}

export default DiagnoseEuropeSelector;
