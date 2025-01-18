"use client";
import React, { useState } from "react";
import { Modal, Form, Input, Button, Typography, Spin } from "antd";
import { IModal } from "@/features/diagnose/DiagnoseCreate.modal"; // Update path as needed
import { IAdmin } from "../_types"; // Update with actual Admin type
import { AdminQuery } from "../admin.query"; // Update with actual query

const { Title } = Typography;

function AdminEditModal({ open, setOpen, id }: IModal & { id: number }) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const { data: admin, isError, isPending } = AdminQuery.useDetail(id);
  const editAdmin = AdminQuery.useEdit(); // Assuming there is an edit mutation for admins
  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      // Call the onUpdate function with the updated admin data
      setLoading(false);
      setOpen(false);
      editAdmin.mutate({ id, ...values });
    } catch (error) {
      console.error("Failed:", error);
    }
  };

  const handleCancel = () => {
    setOpen(false);
  };

  if (!admin) return <Spin size="large" tip="Loading..." />;

  return (
    <Modal
      title={`Админ засах - ${admin?.data?.name!}`}
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Хадгалах"
      cancelText="Болих"
      confirmLoading={loading}
      centered
      width={800}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          name: admin?.data?.name,
          email: admin?.data?.email,
          role: admin?.data?.role,
        }}
      >
        <Form.Item
          label="Нэр"
          name="name"
          rules={[{ required: true, message: "Нэр оруулна уу!" }]}
        >
          <Input placeholder="Нэр" />
        </Form.Item>
        <Form.Item
          label="Имэйл"
          name="email"
          rules={[
            { required: true, message: "Имэйл оруулна уу!" },
            { type: "email", message: "Буруу имэйл хаяг!" },
          ]}
        >
          <Input placeholder="Имэйл" />
        </Form.Item>
        <Form.Item
          label="Тамга"
          name="role"
          rules={[{ required: true, message: "Тамга оруулна уу!" }]}
        >
          <Input placeholder="Тамга" />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default AdminEditModal;
