import React, { useEffect } from "react";
import { Modal, Form, Input, Button, message } from "antd";
import { IModal } from "@/features/diagnose/DiagnoseCreate.modal";
import { IManage } from "@/features/manage/_types";
import { ManageQuery } from "@/features/manage/manage.query";

interface PurchaseInfoSettingsModalProps extends IModal {
  initialValues?: Partial<IManage>;
}

const PurchaseInfoSettingsModal = ({
  open,
  setOpen,
  initialValues,
}: PurchaseInfoSettingsModalProps) => {
  const [form] = Form.useForm();
  const editMutation = ManageQuery.useEdit(1);
  useEffect(() => {
    // Set initial values into form if initialValues are provided
    if (initialValues) {
      const bankAccount = initialValues.bankAccount || "";
      // Split the bank account into parts (bank name, account number, account holder)
      const parts = bankAccount.split(",").map((part) => part.trim());
      // If parts are less than 3, set the remaining fields to empty
      form.setFieldsValue({
        bankName: parts[0] || "",
        accountNumber: parts[1] || "",
        accountHolder: parts[2] || "",
      });
    }
  }, [initialValues, form]);

  const handleOk = () => {
    form.submit();
    setOpen(false);
  };

  const handleCancel = () => {
    setOpen(false);
  };

  const onFinish = (values: any) => {
    // Join the parts back together to store in a single field (bankAccount)
    const { bankName, accountNumber, accountHolder, ...otherData } = values;
    const bankAccount = `${bankName}, ${accountNumber}, ${accountHolder}`;
    console.log("Form values:", values);
    console.log("Bank Account:", bankAccount);
    const payload = { bankAccount, ...otherData };
    console.log("payload", payload);
    editMutation.mutate(payload, {
      onSuccess: () => {
        setOpen(false);
        message.success("Төлбөрийн сануулгын мэдээлэл шинэчлэгдлээ");
      },
    });
  };

  return (
    <Modal
      title="Сануулгын тохиргоо"
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      footer={null}
      centered
      width={800}
    >
      <Form
        form={form}
        initialValues={initialValues}
        onFinish={onFinish}
        layout="vertical"
      >
        <Form.Item label="Банкны нэр" name="bankName">
          <Input placeholder="Банкны нэр" />
        </Form.Item>

        <Form.Item label="Данс" name="accountNumber">
          <Input placeholder="Данс" />
        </Form.Item>

        <Form.Item label="Данс эзэмшигч нэр" name="accountHolder">
          <Input placeholder="Account Holder" />
        </Form.Item>

        <Form.Item label="Хэдэн сарын төлбөр болох эсэх" name="paymentMonth">
          <Input placeholder="Account Holder" type="number" />
        </Form.Item>

        <Form.Item label="Жич:" name="desc">
          <Input.TextArea
            placeholder="Account Holder"
            autoSize={{ minRows: 6, maxRows: 30 }}
          />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Хадгал
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default PurchaseInfoSettingsModal;
