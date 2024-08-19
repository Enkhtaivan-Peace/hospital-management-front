"use client";
import { NextPage } from "next";
import React, { useState } from "react";
import DiagnoseEuropeDetail from "@/features/diagnoseEurope/DiagnoseEurope.detail";
import DiagnoseEuropeDetailPatients from "@/features/diagnoseEurope/DiagnoseEurope.detail.patients";

const DiagnoseEuropeDetailPage: NextPage = ({ params }: any) => {
  const [isShowDiagnoseDetailPatients, setIsShowDiagnoseDetailPatients] =
    useState(false);

  return (
    <div className="flex flex-col gap-5">
      <DiagnoseEuropeDetail
        id={params.id}
        isShowDiagnoseDetailPatients={isShowDiagnoseDetailPatients}
        setIsShowDiagnoseDetailPatients={setIsShowDiagnoseDetailPatients}
      />
      {isShowDiagnoseDetailPatients && (
        <DiagnoseEuropeDetailPatients id={params.id} />
      )}
    </div>
  );
};

export default DiagnoseEuropeDetailPage;
