"use client";
import { NextPage } from "next";
import React from "react";
import PatientDetail from "@/features/patient/Patient.detail";
import { useParams } from "next/navigation";
import { PatientProvider } from "@/features/patient/patient.context";
const PatientDetailPage: NextPage = () => {
  const params = useParams();
  const id = params?.id;

  if (!id) {
    return <div>Loading...</div>;
  }

  return (
    <PatientProvider>
      <PatientDetail id={+id} />
    </PatientProvider>
  );
};

export default PatientDetailPage;
