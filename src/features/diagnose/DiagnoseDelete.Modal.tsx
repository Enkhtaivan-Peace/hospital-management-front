"use client";
import { Alert, Flex, Modal, Typography } from "antd";
import React from "react";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { IRes } from "@/common/axios/axios.service";
import { IDiagnose } from "./_type";
import { useParams, useRouter } from "next/navigation";
import { diagnoseService } from "./diagnose.service";
import { IModal } from "./DiagnoseCreate.modal";
import { useDeleteDiagnose } from "./diagnose.query";
import { useDeleteDiagnoseHistories } from "../patient/diagnoseHistory/diagnoseHistory.query";

function DiagnoseDeleteModal({ open, setOpen }: IModal) {
  const queryClient = useQueryClient();
  const params = useParams();
  const { id } = params;
  const router = useRouter();
  const cachedData: IRes<IDiagnose> | undefined = queryClient.getQueryData([
    "diagnoseDetailPatients",
    { id },
  ]);

  const deleteDiagnose = useDeleteDiagnose({
    id: +id,
    callback: () => {
      setOpen(false);
      router.push("/admin/diagnose");
    },
  });
  const deleteDiagnoseHistories = useDeleteDiagnoseHistories({
    diagnoseId: +id,
  });

  const {
    data: patientsData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["diagnoseDetailPatients"],
    queryFn: async () => {
      const res = await diagnoseService.fetchDiagnosePatients({
        diagnoseId: +id,
      });
      return res;
    },
  });
  const patientsCount = patientsData?.data?.patients?.data.length;

  const handleOk = () => {
    deleteDiagnose.mutate();
    // deleteDiagnoseHistories.mutate();
  };

  const handleCancel = () => {
    setOpen(false);
  };
  return (
    <Modal
      title="Онош устгах"
      open={open}
      onOk={handleOk}
      confirmLoading={false}
      onCancel={handleCancel}
      okText="Тийм"
      cancelText="Үгүй"
      okButtonProps={{ danger: true }}
    >
      <Flex align="center" gap={10}>
        <ExclamationCircleOutlined
          style={{ color: "#faad14", fontSize: "24px" }}
        />
        <Flex vertical gap={5}>
          {patientsCount === 0 ? (
            <Typography.Text type="danger">
              Энэ оношийг устгахдаа итгэлтэй байна уу?<br></br> Энэхүү оноштой
              холбоотой өвчтөний түүх байхгүй.
            </Typography.Text>
          ) : (
            <>
              <Typography.Text type="danger">
                Энэ оношийг устгахдаа итгэлтэй байна уу?<br></br> Энэхүү оноштой
                холбоотой {patientsCount} ширхэг өвчний түүх бүхий бүртгэл
                байна.{" "}
              </Typography.Text>
              <Typography.Text type="danger">
                Хэрэв энэ оношийг устгах бол энэ оноштой холбоотой бүртгэгдсэн
                өвчтөний түүхүүд дагаж устгагдах болохыг анхаарна уу!
              </Typography.Text>
            </>
          )}

          {/* <Typography.Text type="warning">
            Устгагдсан оношийг дахин сэргээхийг хүсвэл Онош цэснээс Түүх дэд
            цэсийг сонгон орж сэргээнэ үү!
          </Typography.Text> */}
        </Flex>
      </Flex>
    </Modal>
  );
}

export default DiagnoseDeleteModal;
