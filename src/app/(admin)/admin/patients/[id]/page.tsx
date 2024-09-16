"use client";
import { NextPage } from "next";
import React from "react";
import PatientDetail from "@/features/patient/Patient.detail";
import { useParams } from "next/navigation";
const PatientDetailPage: NextPage = () => {
  const params = useParams();
  const id = params?.id;
  return (
    <div>
      <PatientDetail id={+id!} />
    </div>
  );
};

export default PatientDetailPage;
