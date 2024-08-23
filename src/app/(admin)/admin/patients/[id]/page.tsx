"use client";
import { NextPage } from "next";
import React from "react";
import { useRouter } from "next/navigation";
import PatientDetail from "@/features/patient/Patient.detail";

const PatientDetailPage: NextPage = ({ params }: any) => {
  const { id } = params;
  const router = useRouter();

  return (
    <div>
      <PatientDetail id={id} />
    </div>
  );
};

export default PatientDetailPage;
