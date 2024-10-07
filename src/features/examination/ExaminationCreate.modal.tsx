"use client";
import {
  Flex,
  Form,
  Input,
  Modal,
  Radio,
  Typography,
  Card,
  DatePicker,
} from "antd";
import React, { useState } from "react";
import { useCreateExamination } from "./examination.query";
import dynamic from "next/dynamic";
import { IModal } from "../diagnose/DiagnoseCreate.modal";
import { IPatient } from "../patient/_types";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
const { Title, Text } = Typography;
import { message } from "antd";
import dayjs from "@/common/date/dayjs";

function ExaminationCreateModal({
  open,
  setOpen,
  chosenPatient,
  fromPatientDetail,
}: IModal & { chosenPatient: IPatient | null; fromPatientDetail?: boolean }) {
  const [convertedText, setConvertedText] = useState("Some default content");
  const [examinationType, setExaminationType] = useState<
    "эсийн" | "багажийн" | "лабораторын"
  >("эсийн");
  const [givenDate, setGivenDate] = useState<Date | null>(null);

  const [form] = Form.useForm();

  const createExamination = useCreateExamination({ fromPatientDetail });

  const handleOk = () => {
    if (!chosenPatient?.id) {
      message.error("Үйлчлүүлэгч сонгоогүй байна!");
      return;
    }

    form
      .validateFields()
      .then((values) => {
        return createExamination.mutate({
          name: values.name,
          desc: convertedText,
          patientId: +chosenPatient?.id!,
          type: examinationType,
          givenDate,
        });
      })
      .then(() => {
        setOpen(false);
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
      title="Шинжилгээ нэмэх"
      open={open}
      onOk={handleOk}
      confirmLoading={createExamination.isPending}
      onCancel={handleCancel}
      okText="Хадгалах"
      cancelText="Болих"
      centered
      width={800} // Adjust the modal width as needed
    >
      <Flex gap={20}>
        {/* Patient Information Section */}
        <Card style={{ width: "300px", borderRadius: "8px" }}>
          <Title level={4}>Үйлчлүүлэгчийн мэдээлэл</Title>
          <Text strong>Нэр: </Text>
          <Text>{chosenPatient?.name}</Text>
          <br />
          <Text strong>Регистрийн дугаар: </Text>
          <Text>{chosenPatient?.registerNumber}</Text>
          <br />
          <Text strong>Утас: </Text>
          <Text>{chosenPatient?.phone ?? "Мэдээлэл байхгүй"}</Text>
          <br />
          <Text strong>Хаяг: </Text>
          <Text>{chosenPatient?.address ?? "Мэдээлэл байхгүй"}</Text>
        </Card>

        {/* Examination Form Section */}
        <Form
          form={form}
          layout="vertical"
          style={{ flex: 1 }} // Allow the form to take the remaining space
          initialValues={{ name: "", description: "" }}
        >
          <Form.Item
            label="Шинжилгээний нэр"
            name="name"
            rules={[{ required: true, message: "нэр оруулна уу!" }]}
          >
            <Input placeholder="нэр оруулна уу" />
          </Form.Item>
          <Form.Item label="Шинжилгээний төрөл" required>
            <Radio.Group
              onChange={(e) => setExaminationType(e.target.value)}
              value={examinationType}
            >
              <Radio value="эсийн">Эсийн</Radio>
              <Radio value="багажийн">Багажийн</Radio>
              <Radio value="лабораторын">Лабораторын</Radio>
            </Radio.Group>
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
              style={{ minHeight: "200px" }} // Adjust the height of the editor
            />
          </Form.Item>
          <Form.Item
            label="Шинжилгээ өгсөн огноо"
            required
            validateStatus={givenDate ? "success" : "error"}
            help={!givenDate ? "Огноо оруулах шаардлагатай!" : ""}
          >
            <DatePicker
              value={givenDate}
              onChange={(date) => setGivenDate(date)}
              style={{ width: "100%" }}
              placeholder="Огноо сонгоно уу"
            />
          </Form.Item>
        </Form>
      </Flex>
    </Modal>
  );
}

export default ExaminationCreateModal;
