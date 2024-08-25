import React, { useState } from "react";
import { usePatientDiagnoses } from "./patient.query";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { Button, Flex, Tag, Typography } from "antd";
import DiagnoseDetailModal from "../diagnose/DiagnoseDetail.modal";
import DiagnoseEuropeDetailModal from "../diagnoseEurope/DiagnoseEuropeDetail.modal";
import AddDiagnoseToPatientModal from "./diagnoseToPatient/AddDiagnoseToPatient.modal";
import PatientDiagnoseDeleteModal from "./diagnoseToPatient/PatientDiagnoseDelete.modal";
import { IDiagnose } from "../diagnose/_type";
import PatientEuropeDiagnoseDeleteModal from "./diagnoseToPatient/PatientEuropeDiagnoseDeleteModal";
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
  const [selectedDiagnose, setSelectedDiagnose] = useState<IDiagnose>();

  const { data, error, isError, isLoading } = usePatientDiagnoses(id);

  const patientDiagnoses = data?.data;

  const [showDiagnoseDeleteModal, setShowDiagnoseDeleteModal] = useState(false);
  const [showEuroDiagnoseDeleteModal, setShowEuroDiagnoseDeleteModal] =
    useState(false);
  const handleDeleteModal = (e: any, diagnose: IDiagnose, isEuro: boolean) => {
    e.preventDefault();
    if (isEuro) setShowEuroDiagnoseDeleteModal(true);
    else setShowDiagnoseDeleteModal(true);
    setSelectedDiagnose(diagnose);
  };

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
                        key={"main-diagnoses-" + idx}
                        color="volcano"
                        closable
                        onClose={(e: any) =>
                          handleDeleteModal(e, diagnose, false)
                        }
                        onClick={() => {
                          setShowDiagnoseDetailModal(true);
                          setSelectedDiagnoseId(diagnose.id);
                          setSelectedDiagnose(diagnose);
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
          </Flex>
          <Flex gap="4px 0" wrap>
            {patientDiagnoses?.diagnoses?.europeDiagnoses?.length! > 0
              ? patientDiagnoses?.diagnoses?.europeDiagnoses.map(
                  (diagnose, idx) => (
                    <button className="ghost-btn">
                      <Tag
                        key={"europe-diagnoses-" + idx}
                        color="volcano"
                        closable
                        onClose={(e: any) =>
                          handleDeleteModal(e, diagnose, true)
                        }
                        onClick={() => {
                          setShowDiagnoseEuroDetailModal(true);
                          setSelectedDiagnoseId(diagnose.id);
                          setSelectedDiagnose(diagnose);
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
        // id={selectedDiagnoseId}
        diagnose={selectedDiagnose}
        open={showDiagnoseDetailModal}
        setOpen={setShowDiagnoseDetailModal}
      />
      <DiagnoseEuropeDetailModal
        // id={selectedDiagnoseId}
        diagnose={selectedDiagnose}
        open={showDiagnoseEuroDetailModal}
        setOpen={setShowDiagnoseEuroDetailModal}
      />
      <AddDiagnoseToPatientModal
        open={showAddDiagnosesPatientModal}
        setOpen={setAddDiagnosesPatientModal}
        addedDiagnoses={patientDiagnoses?.diagnoses}
      />
      <PatientDiagnoseDeleteModal
        open={showDiagnoseDeleteModal}
        setOpen={setShowDiagnoseDeleteModal}
        diagnose={selectedDiagnose}
      />
      <PatientEuropeDiagnoseDeleteModal
        open={showEuroDiagnoseDeleteModal}
        setOpen={setShowEuroDiagnoseDeleteModal}
        diagnose={selectedDiagnose}
      />
    </HandleQueryState>
  );
}

export default PatientDiagnoses;
