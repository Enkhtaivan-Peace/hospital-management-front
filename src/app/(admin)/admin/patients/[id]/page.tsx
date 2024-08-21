"use client";
import { NextPage } from "next";
import React from "react";
import { usePatientById } from "@/features/patient/patient.query";
import { useRouter } from "next/navigation";
import { Spin, Alert, Button } from "antd";
import PatientDetail from "@/features/patient/Patient.detail";

const PatientDetailPage: NextPage = ({ params }: any) => {
  const { id } = params;
  const router = useRouter();

  // Fetch the patient data using the usePatientById hook
  const { data, error, isLoading } = usePatientById(id);

  if (isLoading) {
    return <Spin tip="Loading patient details..." />;
  }

  if (error) {
    return (
      <Alert
        message="Error"
        description="Failed to load patient details."
        type="error"
        showIcon
        action={<Button onClick={() => router.back()}>Go Back</Button>}
      />
    );
  }

  if (!data) {
    return (
      <Alert
        message="Not Found"
        description="The patient you're looking for does not exist."
        type="warning"
        showIcon
        action={<Button onClick={() => router.back()}>Go Back</Button>}
      />
    );
  }

  // Assuming 'data' contains the patient details
  const patient = data.data;

  return (
    <div>
      <PatientDetail id ={id} />
    </div>
  );
};

export default PatientDetailPage;
