"use client";
import { IModal } from "@/features/diagnose/DiagnoseCreate.modal";
import React from "react";
import { IPatientDiagnoseHistory } from "../_types";

function PDiagnoseHistoryEditModal({
  open,
  setOpen,
  diagnoseHistory,
}: IModal & { diagnoseHistory: IPatientDiagnoseHistory }) {
  return <div>PDiagnoseHistoryEditModal</div>;
}

export default PDiagnoseHistoryEditModal;
