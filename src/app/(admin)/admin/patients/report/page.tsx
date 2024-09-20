import React from "react";
import MonthByMonth from "./MonthByMonth";
import PatientsMonthByDay from "./MonthByDay";

function PatientsReportsPage() {
  return (
    <div>
      <MonthByMonth />
      <PatientsMonthByDay />
    </div>
  );
}

export default PatientsReportsPage;
