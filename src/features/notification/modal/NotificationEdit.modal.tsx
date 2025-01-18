"use client";
import React, { useState } from "react";
import { Modal, Form, Input, Button, Typography } from "antd";
import { IModal } from "@/features/diagnose/DiagnoseCreate.modal";
import { INotification } from "../_types";
import { NotificationQuery } from "../notification.query";

const { Title } = Typography;

function NotificationEditPopup({ open, setOpen, id }: IModal & { id: number }) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  console.log("NotificationEditPopup", id);
  const {
    data: notification,
    isError,
    isPending,
  } = NotificationQuery.useDetail(id);
  const editNotification = NotificationQuery.useEdit();

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      // Call the onUpdate function with the updated notification data
      setLoading(false);
      setOpen(false);
      editNotification.mutate({ id, ...values });
    } catch (error) {
      console.error("Failed:", error);
    }
  };

  const handleCancel = () => {
    setOpen(false);
  };

  if (!notification) return;

  return (
    <Modal
      title={`Мэдэгдэл засах`}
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
          title: notification?.data?.title,
          message: notification?.data?.message,
        }}
      >
        <Form.Item
          label="Мэдэгдлийн гарчиг"
          name="title"
          rules={[{ required: true, message: "Мэдэгдлийн гарчиг оруулна уу!" }]}
        >
          <Input placeholder="Мэдэгдлийн гарчиг" />
        </Form.Item>
        <Form.Item
          label="Мэдэгдлийн мессеж"
          name="message"
          rules={[{ required: true, message: "Мэдэгдлийн мессеж оруулна уу!" }]}
        >
          <Input.TextArea
            placeholder="Мэдэгдлийн мессеж"
            rows={4}
            maxLength={500}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default NotificationEditPopup;
