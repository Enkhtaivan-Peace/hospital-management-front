"use client";
import React, { useEffect, useState } from "react";
import type { FormProps, NotificationArgsProps } from "antd";
import { Button, Card, Col, Form, Input, notification, Row } from "antd";
import { PoweroffOutlined } from "@ant-design/icons";
import Title from "antd/es/typography/Title";
import useBreakpoint from "antd/lib/grid/hooks/useBreakpoint";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

type FieldType = {
  email?: string; // Change 'username' to 'email'
  password?: string;
  remember?: boolean;
};
type NotificationPlacement = NotificationArgsProps["placement"];

function LoginPage() {
  const router = useRouter();
  const { data: session, status: sessionStatus } = useSession();
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const [loading, setLoading] = useState<boolean>();
  const openNotification = (placement: NotificationPlacement) => {
    api.error({
      message: `Нэвтрэх үеийн алдаа!`,
      description: "Имейл эсвэл нууц үг буруу байна.",
      placement,
    });
  };

  const handleValuesChange = () => {
    form.setFields([
      { name: "email", errors: [] },
      { name: "password", errors: [] },
    ]);
  };

  useEffect(() => {
    if (sessionStatus === "authenticated") {
      router.replace("/admin");
    }
  }, [sessionStatus, router]);

  const onFinish: FormProps<FieldType>["onFinish"] = async (values) => {
    setLoading(true);
    try {
      console.log("Success:", values);
      const { email, password } = values;
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });
      console.log(res);
      if (res?.status === 401) {
        openNotification("bottomRight");
        form.setFields([
          {
            name: "email",
            errors: ["Зөв имэйл хаяг оруулна уу!"],
          },
          {
            name: "password",
            errors: ["Зөв нууц үг оруулна уу!"],
          },
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (
    errorInfo
  ) => {
    console.log("Failed:", errorInfo);
  };

  const screens = useBreakpoint();

  return (
    <>
      {contextHolder}
      <Row justify="center" align="middle" style={{ height: "100vh" }}>
        <Col xs={24} sm={16} md={12} lg={8} xl={6}>
          <Card>
            <Title level={2} style={{ textAlign: "center" }}>
              Оточ одь эмнэлэг
            </Title>
            <Form
              form={form}
              name="basic"
              labelCol={{ span: 8 }}
              wrapperCol={{ span: 16 }}
              style={{ maxWidth: 600 }}
              initialValues={{ remember: true }}
              onFinish={onFinish}
              onFinishFailed={onFinishFailed}
              autoComplete="off"
              onValuesChange={handleValuesChange}
            >
              <Form.Item<FieldType>
                label="Имэйл"
                name="email" // Change the name to 'email'
                rules={[
                  { required: true, message: "Имэйл оруулна уу!" },
                  {
                    required: true,
                    message: "Зөв имэйл хаяг оруулна уу!",
                  },
                  {
                    pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Зөв имэйл хаяг оруулна уу!",
                  },
                ]}
              >
                <Input />
              </Form.Item>

              <Form.Item<FieldType>
                label="Нууц үг"
                name="password"
                rules={[{ required: true, message: "Нууц үг оруулна уу!" }]}
              >
                <Input.Password />
              </Form.Item>

              <Form.Item
                wrapperCol={{
                  span: screens.xs ? 24 : 16,
                  offset: screens.xs ? 0 : 8,
                }}
              >
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  loading={loading}
                  style={{
                    fontSize: screens.xs ? "14px" : "16px",
                    padding: screens.xs ? "10px" : "12px",
                  }}
                >
                  Ок
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>
    </>
  );
}

export default LoginPage;
