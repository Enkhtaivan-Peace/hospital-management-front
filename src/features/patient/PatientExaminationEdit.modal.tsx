"use client";
import React, { useEffect, useState } from "react";
import { IModal } from "../diagnose/DiagnoseCreate.modal";
import { Form, Input, message, Modal, Radio } from "antd";
import { IExamination } from "../examination/_types";
import ReactQuill from "react-quill";
import { useUpdateExamination } from "../examination/examination.query";
import dayjs from "dayjs";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { examinationService } from "../examination/examination.service";

function PatientExaminationEditModal({
  open,
  setOpen,
  examination,
}: IModal & { examination: IExamination }) {
  const [convertedText, setConvertedText] = useState("");
  const [form] = Form.useForm();

  const queryClient = useQueryClient();
  const updateExamination = useMutation({
    mutationFn: (updatedData: any) => {
      return examinationService.updateExamination(
        examination?.id!,
        updatedData
      );
    },
    onSuccess: (data) => {
      message.success("Шинжилгээ амжилттай шинэчлэгдлээ!");
      queryClient.invalidateQueries({
        queryKey: ["patient-examinations"],
      });
      setOpen(false);
    },
    onError: (err: any) => {
      console.error("aaa", err);
      message.error(err?.message);
    },
  });

  useEffect(() => {
    if (examination) {
      const initialValues = {
        name: examination?.name,
        desc: examination?.desc,
        type: examination?.type,
        givenDate: dayjs(examination?.givenDate).format("YYYY-MM-DD"),
        createdAt: examination?.createdAt,
      };

      // Set the form fields with the initial values when examination data changes
      form.setFieldsValue(initialValues);
      setConvertedText(initialValues.desc || "");
    }
  }, [examination, form]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      updateExamination.mutate({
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
      title="Шинжилгээ засварлах"
      open={open}
      onOk={handleOk}
      confirmLoading={false}
      onCancel={handleCancel}
      okText="Тийм"
      cancelText="Үгүй"
      centered
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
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
      </Form>
    </Modal>
  );
}

export default PatientExaminationEditModal;
