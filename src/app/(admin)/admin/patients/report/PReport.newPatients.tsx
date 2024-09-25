"use client";
import React from "react";
import MonthByMonth from "./newPatient/MonthByMonth";
import PatientsMonthByDay from "./newPatient/MonthByDay";
import PatientsByMonthCategorizedByAge from "./newPatient/MonthByAge";

function PReportNewPatients() {
  return (
    <div>
      <PatientsMonthByDay />
      <MonthByMonth />
      <PatientsByMonthCategorizedByAge />
    </div>
  );
}

export default PReportNewPatients;
