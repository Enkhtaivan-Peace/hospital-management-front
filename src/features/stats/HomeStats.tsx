import React from "react";
import { Row, Col, Card, Statistic } from "antd";
import {
  UserOutlined,
  TeamOutlined,
  MedicineBoxOutlined,
  SolutionOutlined,
} from "@ant-design/icons";
import { useHomeStats } from "./stats.query";
import { displayJson } from "@/common/utils";
function HomeStats() {
  const { data, isLoading, isError } = useHomeStats();

  return (
    <Row gutter={[16, 16]}>
      {/* {displayJson(data?.data)} */}
      <Col xs={24} sm={12} md={12} lg={6}>
        <Card>
          <Statistic
            title="Үйлчлүүлэгч"
            value={data?.data?.totalPatient}
            prefix={<UserOutlined />}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} md={12} lg={6}>
        <Card>
          <Statistic
            title="Бүртгэгч эмч"
            value={data?.data?.totalAdmin}
            prefix={<TeamOutlined />}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} md={12} lg={6}>
        <Card>
          <Statistic
            title="Уламжлалт онош"
            value={data?.data?.totalDiagnose}
            prefix={<MedicineBoxOutlined />}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} md={12} lg={6}>
        <Card>
          <Statistic
            title="Европ онош"
            value={data?.data?.totalDiagnoseEurope}
            prefix={<SolutionOutlined />}
          />
        </Card>
      </Col>
    </Row>
  );
}

export default HomeStats;
