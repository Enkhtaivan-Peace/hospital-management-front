"use client";
import React, { useState } from "react";
import {
  Table,
  Button,
  Space,
  Pagination,
  Flex,
  Alert,
  TableColumnsType,
} from "antd";
import { usePagination } from "@/common/pagination/usePaginate";
import dayjs from "dayjs";
import HandleQueryState from "@/common/cache/HandleQueryState";
import useSearch from "@/common/search/useSearch";
import useTable from "@/common/table/useTable";
import { NotificationQuery } from "./notification.query";
import SearchResultText from "@/common/search/SearchResultText";
import NotificationDetailPopup from "./modal/NotificationDetail.modal";
import NotificationEditPopup from "./modal/NotificationEdit.modal";

const NotificationTable = () => {
  const [openEdit, setOpenEdit] = useState<boolean>(false);
  const [selectedNotificationID, setSelectedNotificationID] = useState<
    number | null
  >(null);

  const { search, page, limit, urlParams, createPageURL } = usePagination();
  const {
    searchTerm,
    doSearch,
    setDoSearch,
    searchResultText,
    setSearchResultText,
    doSearchFunc,
  } = useSearch();
  const {
    handleReset,
    handleSearch,
    searchText,
    searchedColumn,
    setSearchText,
    setSearchedColumn,
    getColumnSearchProps,
  } = useTable({
    callback: (val) => setSearchResultText(val),
  });

  const {
    data: notificationsRes,
    isLoading,
    isError,
    error,
  } = NotificationQuery.useList({
    page,
    limit,
    items: { doSearch, searchText, searchedColumn },
  });

  const handleEditNotification = (record: any) => {
    console.log("row click", record);
    setSelectedNotificationID(record.id);
    setOpenEdit(true);
  };

  if (notificationsRes?.data) {
    const modifiedData = notificationsRes.data.map((item, index) => ({
      ...item,
      rowId: index + 1 + (page - 1) * limit,
    }));

    const columns: TableColumnsType<any> = [
      {
        title: "№",
        dataIndex: "rowId",
        key: "rowId",
        width: 50,
      },
      {
        title: "Мэдэгдэл гарчиг",
        dataIndex: "title",
        key: "title",
        width: 250,
        ...getColumnSearchProps("title" as any),
      },
      {
        title: "Мессеж",
        dataIndex: "message",
        key: "message",
        render: (text: string) => {
          const shortText =
            text.length > 20 ? `${text.substring(0, 50)}...` : text;
          return <span>{shortText}</span>;
        },
      },
      {
        title: "Үүсгэсэн огноо",
        dataIndex: "createdAt",
        key: "createdAt",
        width: 135,
        render: (date: string) => dayjs(date).format("YYYY-MM-DD"),
      },
      {
        title: "Үйлдлүүд",
        key: "actions",
        render: (_: any, record: any) => (
          <Space>
            <Button type="link" onClick={() => handleEditNotification(record)}>
              засах
            </Button>
          </Space>
        ),
      },
    ];
    return (
      <HandleQueryState
        data={notificationsRes?.data}
        msg={notificationsRes?.message}
        isLoading={isLoading}
        isError={isError}
        error={error}
      >
        {searchResultText && (
          <SearchResultText
            text={searchResultText}
            setDoSearch={setDoSearch}
            setSearchResultText={setSearchResultText}
            resetCallback={() => {
              setSearchText("");
              setSearchedColumn("");
            }}
          />
        )}
        <Table
          columns={columns}
          dataSource={modifiedData}
          rowKey="rowId"
          pagination={false}
          locale={{
            emptyText: "Өгөгдөл байхгүй!",
          }}
          scroll={{ x: "fit-content" }}
        />
        <Flex justify="flex-end" style={{ marginTop: "20px" }}>
          <Pagination
            current={page}
            pageSize={limit}
            total={notificationsRes?.paginate?.total || 0}
            onChange={createPageURL}
            showSizeChanger
            pageSizeOptions={["10", "20", "50"]}
          />
        </Flex>
        <NotificationEditPopup
          id={selectedNotificationID!}
          open={openEdit}
          setOpen={setOpenEdit}
        />
      </HandleQueryState>
    );
  }

  return <Alert message="Өгөгдөл байхгүй!" type="info" />;
};

export default NotificationTable;
