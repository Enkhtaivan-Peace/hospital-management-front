"use client";
import React, { useState } from "react";
import { Card, Space, Button, Form, Input, message, Alert } from "antd";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { diagnoseEuropeService } from "@/features/diagnoseEurope/diagnoseEurope.service";
import { UndoOutlined } from "@ant-design/icons";
import { useQueryClient } from "@tanstack/react-query";
import { IRes } from "@/common/axios/axios.service";
import { IDiagnose } from "@/features/diagnose/_type";
import dynamic from "next/dynamic";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

function DiagnoseEuropeEditPage({ params }: any) {
  const [convertedText, setConvertedText] = useState("Some default content");

  const { id } = params;
  const queryClient = useQueryClient();
  const cachedData: IRes<IDiagnose> | undefined = queryClient.getQueryData([
    "diagnoseEuropeDetail",
    { id },
  ]);
  if (!cachedData) {
    return (
      <Alert message="Алдаа!" description={"ийм хуудас байхгүй"} type="error" />
    );
  }
  const initialValues = {
    name: cachedData?.data?.name,
    description: cachedData?.data?.description,
  };

  const router = useRouter();
  const [form] = Form.useForm();

  const updateDiagnoseMutation = useMutation({
    mutationFn: (updatedDiagnose: any) => {
      return diagnoseEuropeService.editDiagnose({
        id,
        data: updatedDiagnose,
      });
    },
    onSuccess: () => {
      message.success("Европ онош амжилттай шинэчлэгдлээ!");
      router.push("/admin/diagnoseEurope");
    },
    onError: (error: any) => {
      message.error(
        `Алдаа гарлаа: ${error.response?.data?.message || error.message}`
      );
    },
  });

  const handleFinish = (values: any) => {
    updateDiagnoseMutation.mutate(values);
  };

  return (
    <Card title="Европ оношийг засах">
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={initialValues}
      >
        <Form.Item
          label="Нэр"
          name="name"
          rules={[{ required: true, message: "Нэрийг оруулна уу!" }]}
        >
          <Input placeholder="Оношийн нэрийг оруулна уу" />
        </Form.Item>

        <Form.Item
          label="Тайлбар"
          name="description"
          rules={[{ required: true, message: "Тайлбарыг оруулна уу!" }]}
        >
          <ReactQuill
            theme="snow"
            value={convertedText}
            onChange={setConvertedText}
            style={{ minHeight: "300px" }}
          />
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
            loading={updateDiagnoseMutation.isPending}
          >
            Засах
          </Button>
        </Space>
      </Form>
    </Card>
  );
}

export default DiagnoseEuropeEditPage;
