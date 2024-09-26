"use client";
import {
  Card,
  Flex,
  InputNumber,
  Select,
  Space,
  FormProps,
  DatePicker,
  DatePickerProps,
} from "antd";
import { NextPage } from "next";
import React, { useState } from "react";
import { Form, Input, Button, Switch } from "antd";
import { useRouter } from "next/navigation";
import { alphabets } from "@/features/patient/_alphabets";
import { SaveOutlined, UndoOutlined } from "@ant-design/icons";
import dynamic from "next/dynamic";
import { useCreatePatient } from "@/features/patient/patient.query";
import { capitalize } from "@/common/string/string";
import dayjs, { Dayjs } from "dayjs";
import { displayJson } from "@/common/utils";
import { IPatient } from "@/features/patient/_types";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
type FieldType = {
  firstName: string;
  lastName: string;
  gender: string;
  age: number;
  registerNumber: boolean;
  phone: string;
  address: string;
  desc?: string;
  createdAt?: Dayjs;
};
const PatientAdd: NextPage = () => {
  const router = useRouter();
  const [form] = Form.useForm();

  const [convertedText, setConvertedText] = useState("Some default content");
  const [firstSelectValue, setFirstSelectValue] = useState("А");
  const [secondSelectValue, setSecondSelectValue] = useState("А");
  const [registrationNumberInput, setRegistrationNumberInput] = useState("");
  const [date, setDate] = useState<Dayjs>();

  const createPatientMutation = useCreatePatient({});

  const onFinish: FormProps<FieldType>["onFinish"] = async (values: any) => {
    console.log("values", values);
    const registerNumber =
      firstSelectValue + secondSelectValue + registrationNumberInput;

    // Validation for register number length
    if (registerNumber.length !== 10) {
      form.setFields([
        {
          name: "registerNumber",
          errors: ["Регистрийн дугаар 8 оронтой байх ёстой!"],
        },
      ]);
      return;
    }
    const createdAtDate = date?.format("YYYY-MM-DD");
    const payload: any = {
      ...values,
      name: `${capitalize(values.lastName)} ${capitalize(values.firstName)}`,
      registerNumber,
      ...(date && { createdAt: createdAtDate }),
    };
    createPatientMutation.mutate(payload);
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const handleSelectChange = (value: string, selectNumber: number) => {
    if (selectNumber === 1) {
      setFirstSelectValue(value);
    } else {
      setSecondSelectValue(value);
    }
  };

  const handleNumberChange = (value: any) => {
    const stringValue = value?.toString() || "";
    if (stringValue.length <= 8) {
      // Ensure 6 digits, as 2 letters are already selected
      setRegistrationNumberInput(stringValue);
    }
  };
  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
    selectNumber: number
  ) => {
    const key = event.key.toUpperCase(); // Get the uppercase version of the pressed key
    const alphabetOption = alphabets.find((option) => option.value === key);

    if (alphabetOption) {
      event.preventDefault(); // Prevent default behavior if a matching alphabet is found
      handleSelectChange(alphabetOption.value, selectNumber);
    }
  };

  const onChangeDate: DatePickerProps["onChange"] = (date, dateString) => {
    // const formattedDate = date ? dayjs(date).format("YYYY-MM-DD") : "";
    setDate(date);
  };

  return (
    <Card title="Шинээр үйлчлүүлэгч нэмэх">
      <Form
        form={form}
        name="addPatient"
        labelCol={{ flex: "160px" }}
        labelAlign="left"
        labelWrap
        wrapperCol={{ flex: 1 }}
        layout="horizontal"
        colon={false}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
      >
        <Form.Item<FieldType>
          label="Овог"
          name="lastName"
          rules={[{ required: true, message: "Овог оруулна уу!" }]}
        >
          <Input placeholder="Овог" />
        </Form.Item>
        <Form.Item<FieldType>
          label="Нэр"
          name="firstName"
          rules={[{ required: true, message: "Нэр оруулна уу!" }]}
        >
          <Input placeholder="Нэр" />
        </Form.Item>
        <Form.Item<FieldType>
          label="Хүйс"
          name="gender"
          valuePropName="checked"
        >
          <Switch checkedChildren="Эр" unCheckedChildren="Эм" />
        </Form.Item>
        <Form.Item<FieldType>
          label="Нас"
          name="age"
          rules={[{ required: true, message: "Нас оруулна уу!" }]}
        >
          <InputNumber maxLength={3} placeholder="123" />
        </Form.Item>

        <Form.Item<FieldType>
          label="Регистрийн дугаар"
          name="registerNumber"
          rules={[{ required: true, message: "Регистрийн дугаар оруулна уу!" }]}
        >
          <Space style={{ paddingRight: 10 }}>
            <Select
              value={firstSelectValue}
              style={{ width: 56 }}
              options={alphabets}
              placeholder="Select it"
              onChange={(value) => handleSelectChange(value, 1)}
              onKeyDown={(event) => handleKeyDown(event, 1)}
            />
            <Select
              value={secondSelectValue}
              style={{ width: 56 }}
              options={alphabets}
              placeholder="Select it"
              onChange={(value) => handleSelectChange(value, 2)}
              onKeyDown={(event) => handleKeyDown(event, 2)}
            />
            <InputNumber
              maxLength={8} // Limit to 6 digits since we will have 2 letters
              placeholder="12345678"
              value={registrationNumberInput}
              onChange={handleNumberChange}
              min={0}
              max={99999999}
              style={{ width: "100%" }}
            />
          </Space>
        </Form.Item>

        <Form.Item<FieldType>
          label="Утас"
          name="phone"
          rules={[{ required: true, message: "Утасны дугаар оруулна уу!" }]}
        >
          <Input.OTP length={8} />
        </Form.Item>

        <Form.Item<FieldType>
          label="Хаяг"
          name="address"
          rules={[{ required: true, message: "Хаяг оруулна уу!" }]}
        >
          <Input placeholder="Хаяг" />
        </Form.Item>

        <Form.Item<FieldType> label="Тайлбар" name="desc">
          <ReactQuill
            theme="snow"
            value={convertedText}
            onChange={setConvertedText}
          />
        </Form.Item>
        <Form.Item<FieldType> label="Бүртгэсэн огноо" name="createdAt">
          <DatePicker onChange={onChangeDate} />
        </Form.Item>

        <Flex gap={"small"} justify="end">
          <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
            Хадгалах
          </Button>
          <Button
            type="default"
            onClick={() => router.back()}
            icon={<UndoOutlined />}
          >
            буцах
          </Button>
        </Flex>
      </Form>
    </Card>
  );
};

export default PatientAdd;
