import React, { useState } from "react";
import { usePatientDiagnoses } from "./patient.query";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { Button, Divider, Flex, Tag, Typography } from "antd";
import DiagnoseDetailModal from "../diagnose/DiagnoseDetail.modal";
import DiagnoseEuropeDetailModal from "../diagnoseEurope/DiagnoseEuropeDetail.modal";
const { Title } = Typography;
function PatientDiagnoses({ id }: { id: number }) {
  const [showDiagnoseDetailModal, setShowDiagnoseDetailModal] = useState(false);
  const [showDiagnoseEuroDetailModal, setShowDiagnoseEuroDetailModal] =
    useState(false);
  const [selectedDiagnoseId, setSelectedDiagnoseId] = useState<number | null>(
    null
  );

  const { data, error, isError, isLoading } = usePatientDiagnoses(id);

  const patientDiagnoses = data?.data;
  console.log("gggggg", patientDiagnoses);
  return (
    <HandleQueryState
      data={patientDiagnoses}
      isLoading={isLoading}
      isError={isError}
      error={error}
    >
      <Flex vertical gap={20}>
        <Flex vertical>
          <Title level={5}>Уламжлалт:</Title>
          <Flex gap="4px 0" wrap>
            {patientDiagnoses?.diagnoses?.mainDiagnoses.map((diagnose, idx) => (
              <button className="ghost-btn">
                <Tag
                  color="volcano"
                  key={"main-diagnoses-" + idx}
                  onClick={() => {
                    setShowDiagnoseDetailModal(true);
                    setSelectedDiagnoseId(diagnose.id);
                  }}
                >
                  {diagnose.name}
                </Tag>
              </button>
            ))}
          </Flex>
        </Flex>
        <Flex vertical>
          <Title level={5}>Европ: </Title>
          <Flex gap="4px 0" wrap>
            {patientDiagnoses?.diagnoses?.europeDiagnoses.map(
              (diagnose, idx) => (
                <button className="ghost-btn">
                  <Tag
                    color="volcano"
                    key={"main-diagnoses-" + idx}
                    onClick={() => {
                      setShowDiagnoseEuroDetailModal(true);
                      setSelectedDiagnoseId(diagnose.id);
                    }}
                  >
                    {diagnose.name}
                  </Tag>
                </button>
              )
            )}
          </Flex>
        </Flex>
      </Flex>
      <DiagnoseDetailModal
        id={selectedDiagnoseId}
        open={showDiagnoseDetailModal}
        setOpen={setShowDiagnoseDetailModal}
      />
      <DiagnoseEuropeDetailModal
        id={selectedDiagnoseId}
        open={showDiagnoseEuroDetailModal}
        setOpen={setShowDiagnoseEuroDetailModal}
      />
    </HandleQueryState>
  );
}

export default PatientDiagnoses;
