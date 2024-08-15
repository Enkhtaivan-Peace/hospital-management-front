import { Alert, Spin } from "antd";
import React from "react";

function HandleQueryState({
  isLoading,
  isError,
  error,
  children,
}: {
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  children: React.ReactNode;
}) {
  if (isLoading) {
    return <Spin tip="Loading..." />;
  }
  if (isError) {
    return <Alert message="Error" description={String(error)} type="error" />;
  }
  return <>{children}</>;
}

export default HandleQueryState;
