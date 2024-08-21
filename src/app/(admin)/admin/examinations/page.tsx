"use client";
import ExaminationsTable from "@/features/examination/Examinations.table";
import { Button } from "antd";
import { NextPage } from "next";
import React, { useState } from "react";
import { UsergroupAddOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import ExaminationCreateModal from "@/features/examination/ExaminationCreate.modal";

const ExaminationsPage: NextPage = () => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const showModal = () => {
    setOpen(true);
  };
  return (
    <div className="flex flex-col gap-10">
      <div>
        <Button
          type="primary"
          icon={<UsergroupAddOutlined />}
          onClick={() => router.push("/admin/examinations/add")}
        >
          Шинжилгээ нэмэх
        </Button>
      </div>
      <ExaminationsTable />
      {/* <ExaminationCreateModal open={open} setOpen={setOpen} /> */}
    </div>
  );
};

export default ExaminationsPage;
