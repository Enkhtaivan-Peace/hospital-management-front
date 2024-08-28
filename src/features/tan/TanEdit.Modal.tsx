"use client";
import React, { useEffect, useState } from "react";
import { IModal } from "../diagnose/DiagnoseCreate.modal";
import { Form, Input, Modal } from "antd";
import dayjs from "dayjs";
import { useUpdateTan } from "./tan.query";
import { ITan } from "./_type";
import dynamic from "next/dynamic";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
function TanEditModal({ open, setOpen, tan }: IModal & { tan: ITan }) {
  const [convertedText, setConvertedText] = useState("");
  const [form] = Form.useForm();

  console.log("tan", tan);
  const updateTan = useUpdateTan({
    id: +tan?.id,
    callback: () => setOpen(false),
  });

  useEffect(() => {
    if (tan) {
      const initialValues = {
        name: tan?.name,
        desc: tan?.desc,
        createdAt: dayjs(tan?.createdAt).format("YYYY-MM-DD"),
      };

      // Set the form fields with the initial values when tan data changes
      form.setFieldsValue(initialValues);
      setConvertedText(initialValues.desc || "");
    }
  }, [tan, form]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      updateTan.mutate({
        ...values,
        desc: convertedText,
      });
    });
  };

  const handleOk = () => {
    handleSubmit();
  };

  const handleCancel = () => {
    setOpen(false);
  };

  return (
    <Modal
      title="Тан засварлах"
      open={open}
      onOk={handleOk}
      confirmLoading={updateTan.isPending}
      onCancel={handleCancel}
      okText="Тийм"
      cancelText="Үгүй"
      centered
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item
          label="Тангийн нэр"
          name="name"
          rules={[{ required: true, message: "нэр оруулна уу!" }]}
        >
          <Input placeholder="нэр оруулна уу" />
        </Form.Item>
        <Form.Item label="Тангийн тайлбар" name="desc">
          <ReactQuill
            theme="snow"
            value={convertedText}
            onChange={setConvertedText}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default TanEditModal;
