"use client";
import ExaminationCreateModal from "@/features/examination/ExaminationCreate.modal";
import { IPatient } from "@/features/patient/_types";
import PatientsTable from "@/features/patient/Patients.table";
import { Button, Card, Flex, Typography } from "antd";
import { NextPage } from "next";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
const { Title } = Typography;
import { UndoOutlined } from "@ant-design/icons";

const ExaminationAddPage: NextPage = () => {
  const router = useRouter();
  const [open, setOpen] = useState<boolean>(false);
  const [chosenPatient, setChosenPatient] = useState<IPatient | null>(null);
  const handleChoosePatient = (patient: IPatient) => {
    setChosenPatient(patient);
    setOpen(true);
  };

  return (
    <Card>
      <Flex gap={"small"} justify="end">
        <Button
          type="default"
          onClick={() => router.back()}
          icon={<UndoOutlined />}
        >
          буцах
        </Button>
      </Flex>
      <Title level={5}>Шинжилгээ нэмэх үйлчлүүлэгчийг сонгоно уу :</Title>
      <PatientsTable
        isChosen
        callback={(data: any) => handleChoosePatient(data)}
      />
      <ExaminationCreateModal
        open={open}
        setOpen={setOpen}
        chosenPatient={chosenPatient}
      />
    </Card>
  );
};

export default ExaminationAddPage;
