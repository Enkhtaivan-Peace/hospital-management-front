"use client";
import DiagnoseCreateModal from "@/features/diagnose/DiagnoseCreate.modal";
import DiagnosesTable from "@/features/diagnose/Diagnoses.table";
import { Button } from "antd";
import React, { useState } from "react";
import {  PlusCircleOutlined } from "@ant-design/icons";

function DiagnosePage() {
  const [open, setOpen] = useState(false);

  const showModal = () => {
    setOpen(true);
  };
  return (
    <div className="flex flex-col gap-10">
      <div>
        <Button
          type="primary"
          icon={<PlusCircleOutlined />}
          onClick={() => showModal()}
        >
          нэмэх
        </Button>
      </div>
      <DiagnosesTable />
      <DiagnoseCreateModal open={open} setOpen={setOpen} />
    </div>
  );
}

export default DiagnosePage;
