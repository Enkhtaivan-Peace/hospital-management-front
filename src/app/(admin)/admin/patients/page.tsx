"use client";
import DiagnoseCreateModal from "@/features/diagnose/DiagnoseCreate.modal";
import DiagnosesTable from "@/features/diagnose/Diagnoses.table";
import { Button } from "antd";
import React, { useState } from "react";
import { UsergroupAddOutlined } from "@ant-design/icons";
import PatientsTable from "@/features/patient/Patients.table";
import { useRouter } from "next/navigation";

function PatientsPage() {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-10">
      <div>
        <Button
          type="primary"
          icon={<UsergroupAddOutlined />}
          onClick={() => router.push("/admin/patients/add")}
        >
          нэмэх
        </Button>
      </div>
      <PatientsTable />
    </div>
  );
}

export default PatientsPage;
