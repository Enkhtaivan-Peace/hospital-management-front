"use client";

import React from "react";
import PatientsByMonthCategorizedByAge from "./totalPatient/MonthByAge";
import PatientsMonthByDay from "./totalPatient/MonthByDay";
import MonthByMonth from "./totalPatient/MonthByMonth";

function PReportTotalPatients() {
  return (
    <div>
      <PatientsMonthByDay />
      <MonthByMonth />
      <PatientsByMonthCategorizedByAge />
    </div>
  );
}

export default PReportTotalPatients;
