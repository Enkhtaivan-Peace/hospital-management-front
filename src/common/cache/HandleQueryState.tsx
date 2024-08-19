"use client";
import { Alert, Spin } from "antd";
import React from "react";

function HandleQueryState({
  data,
  msg,
  isLoading,
  isError,
  error,
  children,
}: {
  data: any;
  msg?: string;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  children: React.ReactNode;
}) {
  if (isLoading) {
    return <Spin tip="уншиж байна..." />;
  }
  if (isError) {
    return <Alert message="Алдаа!" description={String(error)} type="error" />;
  }
  if (!data) {
    return <Alert message="Алдаа!" description={String(msg)} type="error" />;
  }

  return <>{children}</>;
}

export default HandleQueryState;
