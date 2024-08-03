"use client";
import React from "react";
import type { FormProps } from "antd";
import { Button, Card, Checkbox, Col, Form, Input, Row } from "antd";
import Title from "antd/es/typography/Title";

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
};

function LoginPage() {
  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    console.log("Success:", values);
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (
    errorInfo
  ) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <Row justify="center" align="middle" style={{ height: "100vh" }}>
      <Col>
        <Card>
          <Title level={2} style={{ textAlign: "center" }}>
            Оточ одь эмнэлэг
          </Title>
          <Form
            name="basic"
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }}
            style={{ maxWidth: 600 }}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
          >
            <Form.Item<FieldType>
              label="Нэр"
              name="username"
              rules={[{ required: true, message: "Нэвтрэх нэр оруулна уу!" }]}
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

            <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
              <Button type="primary" htmlType="submit" block>
                Ок
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Col>
    </Row>
  );
}

export default LoginPage;
