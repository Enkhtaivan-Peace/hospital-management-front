import React from "react";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { Card, Space, Button } from "antd";
const { Title, Paragraph } = Typography;
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { diagnoseService } from "@/features/diagnose/diagnose.service";
import { Typography } from "antd";
import dayjs from "dayjs";

export interface IDiagnoseDetailProps {
  id: number;
  isShowDiagnoseDetailPatients: boolean;
  setIsShowDiagnoseDetailPatients: React.Dispatch<
    React.SetStateAction<boolean>
  >;
}

function DiagnoseDetail({
  id,
  isShowDiagnoseDetailPatients,
  setIsShowDiagnoseDetailPatients,
}: IDiagnoseDetailProps) {
  const router = useRouter();
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["diagnoseDetail", { id }],
    queryFn: async () => {
      const res = await diagnoseService.fetchDiagnoseById({
        id,
      });
      return res;
    },
  });

  console.log(data);
  return (
    <HandleQueryState isLoading={isLoading} isError={isError} error={error}>
      <Card
        title={`'${data?.data?.name.toUpperCase()}' оношийн дэлгэрэнгүй`}
        extra={
          <Button type="primary" onClick={() => router.back()}>
            буцах
          </Button>
        }
      >
        {data && (
          <Space direction="vertical" size="middle" style={{ display: "flex" }}>
            <Paragraph>
              <strong>Нэр:</strong> {data?.data?.name}
            </Paragraph>
            <Paragraph>
              <strong>Тайлбар:</strong> {data?.data?.description}
            </Paragraph>
            <Paragraph>
              <strong>Үүсгэсэн огноо:</strong>{" "}
              {dayjs(data?.data?.createdAt).format("YYYY-MM-DD")}
            </Paragraph>
            <Paragraph>
              <strong>Өөрчлөлт хийсэн огноо:</strong>{" "}
              {dayjs(data?.data?.updatedAt).format("YYYY-MM-DD")}
            </Paragraph>
          </Space>
        )}
        <Space direction="vertical" size="middle" style={{ display: "flex" }}>
          <Button
            type="primary"
            onClick={() => {
              setIsShowDiagnoseDetailPatients((prev) => !prev);
            }}
          >
            {`Ийм оноштой үйлчлүүлэгчдийг ${
              isShowDiagnoseDetailPatients ? "нуух" : "харах"
            }`}
          </Button>
        </Space>
      </Card>
    </HandleQueryState>
  );
}

export default DiagnoseDetail;
