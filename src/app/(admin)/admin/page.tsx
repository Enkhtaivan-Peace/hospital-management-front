"use client";
import { Row, Col, Card, Statistic } from "antd";
import React from "react";
import {
  UserOutlined,
  TeamOutlined,
  MedicineBoxOutlined,
  SolutionOutlined,
} from "@ant-design/icons";

function AdminHomePage() {
  return (
    <main style={{ padding: "24px" }}>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={12} lg={6}>
          <Card>
            <Statistic
              title="Үйлчлүүлэгч"
              value={10}
              prefix={<UserOutlined />} // Icon for patients
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={12} lg={6}>
          <Card>
            <Statistic
              title="Бүртгэгч эмч"
              value={10}
              prefix={<TeamOutlined />} // Icon for doctors
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={12} lg={6}>
          <Card>
            <Statistic
              title="Уламжлалт онош"
              value={10}
              prefix={<MedicineBoxOutlined />} // Icon for traditional diagnoses
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={12} lg={6}>
          <Card>
            <Statistic
              title="Европ онош"
              value={10}
              prefix={<SolutionOutlined />} // Icon for European diagnoses
            />
          </Card>
        </Col>
      </Row>
    </main>
  );
}

export default AdminHomePage;
