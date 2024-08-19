"use client";
import DiagnoseEuropeCreateModal from "@/features/diagnoseEurope/DiagnoseEuropeCreate.modal";
import DiagnosesTable from "@/features/diagnoseEurope/DiagnosesEurope.table";
import { Button } from "antd";
import React, { useState } from "react";
import { PlusCircleOutlined } from "@ant-design/icons";

function DiagnoseEuropePage() {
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
      <DiagnoseEuropeCreateModal open={open} setOpen={setOpen} />
    </div>
  );
}

export default DiagnoseEuropePage;
