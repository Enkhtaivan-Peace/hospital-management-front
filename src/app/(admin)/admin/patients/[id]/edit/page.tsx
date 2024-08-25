"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  usePatientById,
  useUpdatePatient,
} from "@/features/patient/patient.query";
import {
  Spin,
  Alert,
  Button,
  Card,
  Form,
  Input,
  Typography,
  Flex,
  InputNumber,
} from "antd";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { message } from "antd";
import { useQueryClient } from "@tanstack/react-query";
import { IPatient } from "@/features/patient/_types";
import { IRes } from "@/common/axios/axios.service";
import { EditOutlined, DeleteOutlined, UndoOutlined } from "@ant-design/icons";

const { Title } = Typography;

function PatientEditPage({ params }: { params: any }) {
  const { id } = params;
  const router = useRouter();
  const queryClient = useQueryClient();
  const cachedData: IRes<IPatient> | undefined = queryClient.getQueryData([
    "patient-detail-" + id,
    { id },
  ]);
  if (!cachedData) {
    return (
      <Alert message="Алдаа!" description={"ийм хуудас байхгүй"} type="error" />
    );
  }
  const initialValues = {
    name: cachedData?.data?.name || "",
    age: cachedData?.data?.age || 0,
    registerNumber: cachedData?.data?.registerNumber || "",
    phone: cachedData?.data?.phone || null,
    address: cachedData?.data?.address || "",
    isUb: cachedData?.data?.isUb || false,
    gender: cachedData?.data?.gender || false,
    desc: cachedData?.data?.desc || "",
    isInControl: cachedData?.data?.isInControl || false,
    createdAt: cachedData?.data?.createdAt || "",
    updatedAt: cachedData?.data?.updatedAt || "",
  };

  const updatePatient = useUpdatePatient({ id });

  const [form] = Form.useForm();

  const handleFinish = (values: any) => {
    updatePatient.mutate(values);
  };
  return (
    <Card
      title="Үйлчлүүлэгчийн мэдээлэл засах"
      extra={
        <Button
          type="default"
          onClick={() => router.back()}
          icon={<UndoOutlined />}
        >
          буцах
        </Button>
      }
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={initialValues}
      >
        <Form.Item
          label="Овог / нэр"
          name="name"
          rules={[{ required: true, message: "Овог / нэр оруулна уу!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Нас"
          name="age"
          rules={[{ required: true, message: "Нас оруулна уу!" }]}
        >
          <InputNumber maxLength={3} placeholder="123" />
        </Form.Item>
        <Form.Item
          label="Регистер"
          name="registerNumber"
          rules={[{ required: true, message: "Регистер оруулна уу!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item label="Утас" name="phone">
          <Input />
        </Form.Item>
        <Form.Item label="Хаяг" name="address">
          <Input />
        </Form.Item>
        <Form.Item label="Тайлбар" name="desc">
          <Input.TextArea />
        </Form.Item>
        <Flex justify="right">
          <Button type="primary" htmlType="submit">
            Шинэчлэх
          </Button>
        </Flex>
      </Form>
    </Card>
  );
}

export default PatientEditPage;
