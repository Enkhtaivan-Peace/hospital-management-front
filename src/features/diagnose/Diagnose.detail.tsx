import React from "react";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { Card, Space, Button, Table, Flex } from "antd";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { diagnoseService } from "@/features/diagnose/diagnose.service";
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

  const columns = [
    {
      title: "Талбар",
      dataIndex: "label",
      key: "label",
      width: "15%",
    },
    {
      title: "Мэдээлэл",
      dataIndex: "value",
      key: "value",
      render: (text: string) => (
        <div dangerouslySetInnerHTML={{ __html: text }} />
      ),
    },
  ];

  const dataSource = [
    {
      key: "1",
      label: "Нэр",
      value: data?.data?.name || "",
    },
    {
      key: "2",
      label: "Тайлбар",
      value: data?.data?.description || "",
    },
    {
      key: "3",
      label: "Үүсгэсэн огноо",
      value: dayjs(data?.data?.createdAt).format("YYYY-MM-DD"),
    },
    {
      key: "4",
      label: "Өөрчлөлт хийсэн огноо",
      value: dayjs(data?.data?.updatedAt).format("YYYY-MM-DD"),
    },
  ];

  return (
    <HandleQueryState isLoading={isLoading} isError={isError} error={error}>
      <Card
        title={`Оношийн дэлгэрэнгүй`}
        extra={
          <Flex gap={"small"}>
            <Button danger type="primary" onClick={() => {}}>
              устгах
            </Button>
            <Button type="primary" onClick={() => {}}>
              засах
            </Button>
            <Button type="default" onClick={() => router.back()}>
              буцах
            </Button>
          </Flex>
        }
      >
        <Table
          columns={columns}
          dataSource={dataSource}
          pagination={false}
          showHeader={false}
          bordered
        />
        <Space
          direction="vertical"
          size="middle"
          style={{ display: "flex", marginTop: "16px" }}
        >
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
