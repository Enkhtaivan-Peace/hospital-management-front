"use client";
import React, { useState } from "react";
import { Badge, Dropdown, Menu } from "antd";
import { BellOutlined } from "@ant-design/icons";
import { NotificationQuery } from "@/features/notification/notification.query";
import NotificationDetailPopup from "@/features/notification/modal/NotificationDetail.modal";

function BellBadge({ overflowCount }: { overflowCount: number }) {
  const [open, setOpen] = useState(false);
  const [selectedNotificationID, setSelectedNotificationID] = useState<
    number | null
  >(null);

  const {
    data: notifications,
    isLoading,
    isError,
  } = NotificationQuery.useList({
    page: 1,
    limit: 10,
    items: {},
  });

  const editNotification = NotificationQuery.useEdit({ isShowMsg: false });

  const handleMarkAsRead = (id: number) => {
    const notificationToMark = notifications?.data?.find(
      (notification) => notification.id === id
    );
    // Локал төлвийг шинэчлэх
    const updatedNotifications = notifications?.data?.map((notification) =>
      notification.id === id ? { ...notification, isRead: true } : notification
    );

    // Локал төлвийг шинэчилсэн дараа сервер рүү шинэчлэх
    if (notificationToMark?.isRead === false && updatedNotifications) {
      editNotification.mutate({ id, isRead: true });
    }
    setOpen(true);
    setSelectedNotificationID(id);
  };

  const menu = (
    <Menu>
      {notifications?.data && notifications?.data?.length > 0 ? (
        notifications?.data?.map((notification) => (
          <Menu.Item
            key={notification?.id}
            onClick={() => handleMarkAsRead(notification?.id!)}
            style={{
              fontWeight: notification.isRead ? "normal" : "bold",
              backgroundColor: notification.isRead ? "white" : "#e6f7ff",
            }}
          >
            <div
              style={{
                whiteSpace: "nowrap", // Prevent text wrapping
                overflow: "hidden", // Hide overflowing text
                textOverflow: "ellipsis", // Add ellipsis for overflow
                maxWidth: "270px", // Set a maximum width for the container
              }}
              title={notification?.message} // Add a tooltip for the full text
            >
              {notification?.title}
            </div>
          </Menu.Item>
        ))
      ) : (
        <Menu.Item key="empty">Мэдэгдэл байхгүй.</Menu.Item>
      )}
    </Menu>
  );

  const unreadCount = notifications?.data?.filter((n) => !n.isRead).length;

  return (
    <>
      <Dropdown
        overlay={menu}
        overlayStyle={{ width: 300 }}
        trigger={["click"]}
        placement="bottomRight"
      >
        <Badge count={unreadCount} overflowCount={overflowCount}>
          <BellOutlined
            style={{ fontSize: "24px", color: "#1890ff", cursor: "pointer" }}
          />
        </Badge>
      </Dropdown>
      <NotificationDetailPopup
        notification={
          notifications?.data?.find((n) => n.id === selectedNotificationID)!
        }
        open={open}
        setOpen={setOpen}
      />
    </>
  );
}

export default BellBadge;
