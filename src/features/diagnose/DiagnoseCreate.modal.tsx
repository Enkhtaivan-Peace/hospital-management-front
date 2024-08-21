"use client";
import React, { Dispatch, useState } from "react";
import { Button, message, Modal, notification, Form, Input } from "antd";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { diagnoseService } from "./diagnose.service";
import dynamic from "next/dynamic";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

export interface IModal {
  open: boolean;
  setOpen: Dispatch<React.SetStateAction<boolean>>;
}

function DiagnoseCreateModal({ open, setOpen }: IModal) {
  const [convertedText, setConvertedText] = useState("Some default content");
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const [api, contextHolder] = notification.useNotification();

  const createDiagnoseMutation = useMutation({
    mutationFn: diagnoseService.createDiagnose,
    onSuccess: () => {
      message.success("Уламжлалт онош амжилттай үүсгэгдлээ!");
      queryClient.invalidateQueries({ queryKey: ["diagnoses"] });
      setOpen(false);
    },
    onError: (error: any) => {
      message.error(
        `Алдаа гарлаа: ${error.response?.data?.message || error.message}`
      );
    },
  });

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        createDiagnoseMutation.mutate({
          name: values.name,
          description: convertedText,
        });
      })
      .catch((error) => {
        console.error("Validate Failed:", error);
      });
  };

  const handleCancel = () => {
    setOpen(false);
  };

  return (
    <Modal
      title="Уламжлалт онош шинээр үүсгэх"
      open={open}
      onOk={handleOk}
      confirmLoading={createDiagnoseMutation.isPending}
      onCancel={handleCancel}
      okText="Үүсгэх"
      cancelText="Болих"
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ name: "", description: "" }}
      >
        <Form.Item
          label="Оношийн нэр"
          name="name"
          rules={[{ required: true, message: "нэр оруулна уу!" }]}
        >
          <Input placeholder="нэр оруулна уу" />
        </Form.Item>
        <Form.Item
          label="Тайлбар"
          name="description"
          rules={[{ required: true, message: "тайлбар оруулна уу!" }]}
        >
          <ReactQuill
            theme="snow"
            value={convertedText}
            onChange={setConvertedText}
            style={{ minHeight: "300px" }}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default DiagnoseCreateModal;
