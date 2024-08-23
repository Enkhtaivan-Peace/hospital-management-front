"use client";
import { NextPage } from "next";
import React from "react";
import PatientDetail from "@/features/patient/Patient.detail";

const PatientDetailPage: NextPage = ({ params }: any) => {
  const { id } = params;

  return (
    <div>
      <PatientDetail id={id} />
    </div>
  );
};

export default PatientDetailPage;
