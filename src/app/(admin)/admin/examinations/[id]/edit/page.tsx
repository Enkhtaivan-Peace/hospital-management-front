"use client";
import { NextPage } from "next";
import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  Button,
  Radio,
  Typography,
  Spin,
  Alert,
  Space,
} from "antd";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { IExamination } from "@/features/examination/_types";
import { IRes } from "@/common/axios/axios.service";
import {
  useDeleteExamination,
  useUpdateExamination,
} from "@/features/examination/examination.query";
import { UndoOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { Title } = Typography;
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

const ExaminationEditPage: NextPage<{ params: { id: string } }> = ({
  params,
}) => {
  const { id } = params;
  const [convertedText, setConvertedText] = useState("");

  const queryClient = useQueryClient();
  const router = useRouter();

  const cachedData: IRes<IExamination> | undefined = queryClient.getQueryData([
    `examination-detail`,
    { id },
  ]);

  if (!cachedData) {
    return (
      <Alert
        message="Алдаа!1"
        description="ийм хуудас байхгүй"
        type="error"
        showIcon
      />
    );
  }

  const initialValues = {
    name: cachedData?.data?.name,
    desc: cachedData?.data?.desc,
    type: cachedData?.data?.type,
    givenDate: dayjs(cachedData?.data?.givenDate).format("YYYY-MM-DD"),
    createdAt: cachedData?.data?.createdAt,
  };

  const [form] = Form.useForm();

  const updateExamination = useUpdateExamination({
    id: Number(id),
  });

  const deleteExamination = useDeleteExamination(+id);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      updateExamination.mutate({
        ...values,
        desc: convertedText,
      });
    });
  };

  useEffect(() => {
    setConvertedText(initialValues.desc || "");
  }, [initialValues.desc]);
  return (
    <div style={{ padding: 20, marginTop: 20 }}>
      <Title level={3}>Шинжилгээ засах</Title>
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        onFinish={handleSubmit}
      >
        <Form.Item
          label="Шинжилгээний нэр"
          name="name"
          rules={[{ required: true, message: "нэр оруулна уу!" }]}
        >
          <Input placeholder="нэр оруулна уу" />
        </Form.Item>
        <Form.Item
          label="Шинжилгээний төрөл"
          name="type"
          rules={[{ required: true, message: "төрөл сонгоно уу!" }]}
        >
          <Radio.Group>
            <Radio value="эсийн">Эсийн</Radio>
            <Radio value="багажийн">Багажийн</Radio>
            <Radio value="лабораторын">Лабораторын</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item
          label="Шинжилгээ өгсөн огноо"
          name="givenDate"
          rules={[{ required: true, message: "огноо сонгоно уу!" }]}
        >
          <Input type="date" />
        </Form.Item>
        <Form.Item label="Шинжилгээний тайлбар" name="desc">
          <ReactQuill value={convertedText} onChange={setConvertedText} />
        </Form.Item>
        <Space style={{ display: "flex", justifyContent: "space-between" }}>
          <Button
            type="default"
            onClick={() => router.back()}
            icon={<UndoOutlined />}
          >
            Буцах
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={updateExamination.isPending}
          >
            Хадгалах
          </Button>
        </Space>
      </Form>
    </div>
  );
};

export default ExaminationEditPage;
