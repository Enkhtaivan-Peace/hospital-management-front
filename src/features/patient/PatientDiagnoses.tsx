import React, { useState } from "react";
import { usePatientDiagnoses } from "./patient.query";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { Button, Divider, Flex, Tag, Typography } from "antd";
import DiagnoseDetailModal from "../diagnose/DiagnoseDetail.modal";
import DiagnoseEuropeDetailModal from "../diagnoseEurope/DiagnoseEuropeDetail.modal";
import AddDiagnoseToPatientModal from "./diagnoseToPatient/AddDiagnoseToPatient.modal";
const { Title } = Typography;

function PatientDiagnoses({ id }: { id: number }) {
  const [showAddDiagnosesPatientModal, setAddDiagnosesPatientModal] =
    useState(false);
  const [showDiagnoseDetailModal, setShowDiagnoseDetailModal] = useState(false);
  const [showDiagnoseEuroDetailModal, setShowDiagnoseEuroDetailModal] =
    useState(false);
  const [selectedDiagnoseId, setSelectedDiagnoseId] = useState<number | null>(
    null
  );

  const { data, error, isError, isLoading } = usePatientDiagnoses(id);

  const patientDiagnoses = data?.data;

  return (
    <HandleQueryState
      data={patientDiagnoses}
      isLoading={isLoading}
      isError={isError}
      error={error}
    >
      <Flex vertical gap={20}>
        <Flex>
          <Button
            type="primary"
            size={"small"}
            onClick={() => setAddDiagnosesPatientModal(true)}
          >
            Онош нэмэх
          </Button>
        </Flex>
        <Flex vertical>
          <Flex gap={10}>
            <Title level={5}>Уламжлалт:</Title>
          </Flex>
          <Flex gap="4px 0" wrap>
            {patientDiagnoses?.diagnoses?.mainDiagnoses?.length! > 0
              ? patientDiagnoses?.diagnoses?.mainDiagnoses.map(
                  (diagnose, idx) => (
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
                  )
                )
              : "Онош оруулаагүй"}
          </Flex>
        </Flex>
        <Flex vertical>
          <Flex gap={10}>
            <Title level={5}>Европ: </Title>
            {/* <Button type="primary" shape="round" size={"small"}>
              онош нэмэх
            </Button> */}
          </Flex>
          <Flex gap="4px 0" wrap>
            {patientDiagnoses?.diagnoses?.europeDiagnoses?.length! > 0
              ? patientDiagnoses?.diagnoses?.europeDiagnoses.map(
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
                )
              : "Онош оруулаагүй"}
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
      <AddDiagnoseToPatientModal
        open={showAddDiagnosesPatientModal}
        setOpen={setAddDiagnosesPatientModal}
        addedDiagnoses={patientDiagnoses?.diagnoses}
      />
    </HandleQueryState>
  );
}

export default PatientDiagnoses;
