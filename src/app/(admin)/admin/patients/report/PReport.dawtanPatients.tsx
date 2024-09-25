"use client";
import React from "react";
import MonthByMonth from "./dawtanPatient/MonthByMonth";
import PatientsMonthByDay from "./dawtanPatient/MonthByDay";
import PatientsByMonthCategorizedByAge from "./dawtanPatient/MonthByAge";
function PReportDawtanPatients() {
  return (
    <div>
      <PatientsMonthByDay />
      <MonthByMonth />
      <PatientsByMonthCategorizedByAge />
    </div>
  );
}

export default PReportDawtanPatients;
