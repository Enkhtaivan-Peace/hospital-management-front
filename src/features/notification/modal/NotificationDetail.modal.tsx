"use client";
import { IModal } from "@/features/diagnose/DiagnoseCreate.modal";
import { Modal, Typography } from "antd";
import React from "react";
import { INotification } from "../_types";
import dayjs from "dayjs";
const { Title, Paragraph } = Typography;
function NotificationDetailPopup({
  open,
  setOpen,
  notification,
}: IModal & { notification: INotification }) {
  const handleOk = () => {};
  const handleCancel = () => {
    setOpen(false);
  };
  const formattedDate = dayjs(notification?.createdAt).format("YYYY-MM-DD");
  return (
    <Modal
      title={`${notification?.title} - / ${formattedDate} /`}
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Хадгалах"
      cancelText="Болих"
      footer={null}
      centered
      width={800} // Adjust the modal width as needed
    >
      <Typography>
        {/* <Paragraph strong>
          Төлөв: {notification?.isRead ? "Уншсан" : "Уншаагүй"}
        </Paragraph> */}
        <Paragraph>{notification?.message || "Тайлбар байхгүй."}</Paragraph>
      </Typography>
    </Modal>
  );
}

export default NotificationDetailPopup;
