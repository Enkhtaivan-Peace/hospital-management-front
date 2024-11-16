"use client";
import React from "react";
import { Card, Typography, Divider } from "antd";
import { useQueryClient } from "@tanstack/react-query";
import { MANAGE_CACHE } from "@/features/manage/manage.query";
import { IManage } from "@/features/manage/_types";

const { Title, Paragraph, Text } = Typography;

function PurchaseInfo() {
  const queryClient = useQueryClient();
  const cachedManageData: TRes<IManage> | undefined = queryClient.getQueryData([
    MANAGE_CACHE,
  ]);

  if (!cachedManageData?.data?.isWarning) {
    return null;
  }

  const bankAccount = cachedManageData?.data?.bankAccount.split(",");
  return (
    <Card
      style={{
        maxWidth: 600,
        margin: "20px auto",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      }}
      title="Системийн мэдээлэл"
    >
      <Title level={4}>Өдрийн мэнд.</Title>
      <Paragraph>
        Одь системийг интернэтэд байршуулсны түрээс төлбөр гарсан байна.
      </Paragraph>
      <Paragraph>
        Та бүхэн {bankAccount?.[0]} - ны{" "}
        <Text type="danger" strong>
          {bankAccount?.[1]}
        </Text>{" "}
        /{bankAccount?.[2]}/ данс руу {cachedManageData?.data?.paymentMonth}{" "}
        дугаар сарын зардал болох{" "}
        <Text type="danger" strong>
          {cachedManageData?.data?.paymentAmount}$
        </Text>{" "}
        -ыг шилжүүлнэ үү.
      </Paragraph>
      <Divider />
      <Paragraph>Жич: {cachedManageData?.data?.desc}</Paragraph>
      <Paragraph>
        Та бүхнийг хүндэтгэсэн програм хөгжүүлэгч{" "}
        <Text strong>С.Энхтайван</Text>
      </Paragraph>
      <Paragraph>
        <Text>Харилцах утас: 99950869</Text>
      </Paragraph>
    </Card>
  );
}

export default PurchaseInfo;
