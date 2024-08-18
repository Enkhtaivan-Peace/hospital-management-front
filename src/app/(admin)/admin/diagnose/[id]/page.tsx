"use client";
import { NextPage } from "next";
import React, { useState } from "react";
import DiagnoseDetail from "@/features/diagnose/Diagnose.detail";
import DiagnoseDetailPatients from "@/features/diagnose/Diagnose.detail.patients";
import DiagnoseDeleteModal from "@/features/diagnose/DiagnoseDelete.Modal";

const DiagnoseDetailPage: NextPage = ({ params }: any) => {
  const [isShowDiagnoseDetailPatients, setIsShowDiagnoseDetailPatients] =
    useState(false);

  return (
    <div className="flex flex-col gap-5">
      <DiagnoseDetail
        id={params.id}
        isShowDiagnoseDetailPatients={isShowDiagnoseDetailPatients}
        setIsShowDiagnoseDetailPatients={setIsShowDiagnoseDetailPatients}
      />
      {isShowDiagnoseDetailPatients && (
        <DiagnoseDetailPatients id={params.id} />
      )}
      
    </div>
  );
};

export default DiagnoseDetailPage;
