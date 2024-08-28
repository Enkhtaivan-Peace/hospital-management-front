"use client";
import { Button } from "antd";
import { NextPage } from "next";
import React, { useState } from "react";
import { PlusCircleOutlined } from "@ant-design/icons";
import TansTable from "@/features/tan/Tan.table";
import TanCreateModal from "@/features/tan/TanCreate.modal";

const TansPage: NextPage = () => {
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
      <TansTable />
      <TanCreateModal open={open} setOpen={setOpen} />
    </div>
  );
};

export default TansPage;
