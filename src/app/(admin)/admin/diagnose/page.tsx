"use client";
import { diagnoseService } from "@/features/diagnose/diagnose.service";
import DiagnosesTable from "@/features/diagnose/Diagnoses.table";
import React, { useEffect } from "react";

function DiagnosePage() {
  return (
    <div>
      <DiagnosesTable />
    </div>
  );
}

export default DiagnosePage;
