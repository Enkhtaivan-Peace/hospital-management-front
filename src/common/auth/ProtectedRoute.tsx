"use client";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import React from "react";
import { Spin, Typography, Button, Row, Col } from "antd";
const { Text } = Typography;

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { data: session, status: sessionStatus } = useSession();

  if (sessionStatus === "loading") {
    return (
      <Row justify="center" align="middle" style={{ height: "100vh" }}>
        <Col>
          <Spin tip="Уншиж байна..." />
        </Col>
      </Row>
    );
  }
  if (sessionStatus === "unauthenticated") {
    return (
      <Row
        justify="center"
        align="middle"
        style={{ height: "100vh", textAlign: "center" }}
      >
        <Col>
          <Text type="danger">Нэвтэрнэ үү!</Text>
          <br />
          <Link href="/login">
            <Button type="link" style={{ color: "red" }}>
              Нэвтрэх хуудас руу буцах
            </Button>
          </Link>
        </Col>
      </Row>
    );
  }

  return <>{children}</>;
}

export default ProtectedRoute;
