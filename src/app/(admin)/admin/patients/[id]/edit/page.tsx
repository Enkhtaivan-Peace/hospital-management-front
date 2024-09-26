"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useUpdatePatient } from "@/features/patient/patient.query";
import {
  Alert,
  Button,
  Card,
  Form,
  Input,
  Typography,
  Flex,
  InputNumber,
  Switch,
} from "antd";
import { useQueryClient } from "@tanstack/react-query";
import { IPatient } from "@/features/patient/_types";
import { IRes } from "@/common/axios/axios.service";
import { UndoOutlined } from "@ant-design/icons";
import { RegisterNumberInput } from "./RegisterNumberInput";
import dynamic from "next/dynamic";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
const { Title } = Typography;

function PatientEditPage({ params }: { params: any }) {
  const { id } = params;
  const router = useRouter();

  const queryClient = useQueryClient();

  const cachedData: IRes<IPatient> | undefined = queryClient.getQueryData([
    "patient-detail-" + id,
  ]);

  if (!cachedData) {
    return (
      <Alert message="Алдаа!" description={"ийм хуудас байхгүй"} type="error" />
    );
  }

  const [desc, setDesc] = useState(cachedData?.data?.desc || "");

  const initialValues = {
    name: cachedData?.data?.name || "",
    age: cachedData?.data?.age || 0,
    registerNumber: cachedData?.data?.registerNumber || "",
    phone: cachedData?.data?.phone || null,
    address: cachedData?.data?.address || "",
    isUb: cachedData?.data?.isUb || false,
    gender: cachedData?.data?.gender || false,
    desc: desc,
    isInControl: cachedData?.data?.isInControl || false,
    createdAt: cachedData?.data?.createdAt || "",
    updatedAt: cachedData?.data?.updatedAt || "",
  };

  const updatePatient = useUpdatePatient({
    id,
    callback: () => router.push("/admin/patients/" + id),
    msg: {
      successMsg: "Үйлчлүүлэгчийн мэдээлэл засагдсан",
      type: "success",
    },
  });

  const [form] = Form.useForm();

  // State for RegisterNumberInput
  const [firstSelectValue, setFirstSelectValue] = useState(
    initialValues.registerNumber.slice(0, 1) || "А"
  );
  const [secondSelectValue, setSecondSelectValue] = useState(
    initialValues.registerNumber.slice(1, 2) || "А"
  );
  const [registrationNumberInput, setRegistrationNumberInput] = useState(
    initialValues.registerNumber.slice(2) || ""
  );

  const handleFinish = (values: any) => {
    const registerNumber =
      firstSelectValue + secondSelectValue + registrationNumberInput;

    const updatedValues = {
      ...values,
      registerNumber,
    };

    updatePatient.mutate(updatedValues);
  };

  useEffect(() => {
    form.setFieldsValue({
      ...initialValues,
      registerNumber: `${firstSelectValue}${secondSelectValue}${registrationNumberInput}`,
    });
  }, [firstSelectValue, secondSelectValue, registrationNumberInput]);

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
        <Form.Item label="Хүйс" name="gender" valuePropName="checked">
          <Switch
            checkedChildren="Эр"
            unCheckedChildren="Эм"
            defaultChecked={initialValues.gender} // Assuming 'true' is for male
          />
        </Form.Item>
        <Form.Item
          label="Регистрийн дугаар"
          name="registerNumber"
          rules={[
            {
              required: true,
              message: "Регистрийн дугаар оруулна уу!",
            },
            {
              pattern: /^[А-Я]{2}[0-9]{8}$/,
              message: "Регистрийн дугаар 'УА88888888' хэлбэртэй байх ёстой!",
            },
          ]}
        >
          <RegisterNumberInput
            firstSelectValue={firstSelectValue}
            setFirstSelectValue={setFirstSelectValue}
            secondSelectValue={secondSelectValue}
            setSecondSelectValue={setSecondSelectValue}
            registrationNumberInput={registrationNumberInput}
            setRegistrationNumberInput={setRegistrationNumberInput}
          />
        </Form.Item>
        <Form.Item label="Утас" name="phone">
          <Input />
        </Form.Item>
        <Form.Item label="Хаяг" name="address">
          <Input />
        </Form.Item>
        <Form.Item label="Тайлбар" name="desc">
          <ReactQuill value={desc} onChange={setDesc} />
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
