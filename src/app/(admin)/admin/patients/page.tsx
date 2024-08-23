"use client";
import PatientsTable from "@/features/patient/Patients.table";
import { UsergroupAddOutlined } from "@ant-design/icons";
import { Button } from "antd";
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
          Үйлчлүүлэгч нэмэх
        </Button>
      </div>
      <PatientsTable />
    </div>
  );
}

export default PatientsPage;
