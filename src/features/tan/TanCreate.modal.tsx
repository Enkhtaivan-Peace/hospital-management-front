"use client";
import React, { Dispatch, useState } from "react";
import { Modal, notification, Form, Input } from "antd";
import { useQueryClient } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import { useCreateTan } from "./tan.query";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

export interface IModal {
  open: boolean;
  setOpen: Dispatch<React.SetStateAction<boolean>>;
}

function TanCreateModal({ open, setOpen }: IModal) {
  const [convertedText, setConvertedText] = useState("Some default content");
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const [api, contextHolder] = notification.useNotification();

  const createTan = useCreateTan({
    callback: () => setOpen(false),
  });

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        createTan.mutate({
          name: values.name,
          desc: convertedText,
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
      title="Тан шинээр үүсгэх"
      open={open}
      onOk={handleOk}
      confirmLoading={createTan.isPending}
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
          label="Тангийн нэр"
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

export default TanCreateModal;
