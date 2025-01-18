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
import HandleQueryState from "@/common/cache/HandleQueryState";
import useSearch from "@/common/search/useSearch";
import useTable from "@/common/table/useTable";
import { AdminQuery } from "../admin.query"; // Update with the correct query
import SearchResultText from "@/common/search/SearchResultText";
import AdminEditPopup from "../modal/AdminEdit.modal"; // Assuming you have AdminEditPopup for editing
import dayjs from "dayjs";

const AdminsTable = () => {
  const [openEdit, setOpenEdit] = useState<boolean>(false);
  const [selectedAdminID, setSelectedAdminID] = useState<number | null>(null);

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
    data: adminsRes,
    isLoading,
    isError,
    error,
  } = AdminQuery.useList({
    page,
    limit,
    items: { doSearch, searchText, searchedColumn },
  });

  // Filter out super-admins from the list
  const filteredAdmins = adminsRes?.data?.filter(
    (admin) => admin.role !== "super-admin"
  );

  if (filteredAdmins) {
    const handleEditAdmin = (record: any) => {
      setSelectedAdminID(record.id);
      setOpenEdit(true);
    };
    const modifiedData = filteredAdmins.map((item, index) => ({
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
        title: "Нэр",
        dataIndex: "name",
        key: "name",
        width: 250,
        ...getColumnSearchProps("name" as any),
      },
      {
        title: "Имэйл",
        dataIndex: "email",
        key: "email",
        width: 250,
      },
      {
        title: "Эрх",
        dataIndex: "role",
        key: "role",
        width: 135,
      },
      {
        title: "Үүсгэсэн огноо",
        dataIndex: "createdAt",
        key: "createdAt",
        // width: 135,
        render: (date: string) => dayjs(date).format("YYYY-MM-DD"),
      },
      {
        title: "Үйлдлүүд",
        key: "actions",
        render: (_: any, record: any) => (
          <Space>
            <Button type="link" onClick={() => handleEditAdmin(record)}>
              засах
            </Button>
          </Space>
        ),
      },
    ];

    return (
      <HandleQueryState
        data={filteredAdmins}
        msg={adminsRes?.message}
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
            total={adminsRes?.paginate?.total || 0}
            onChange={createPageURL}
            showSizeChanger
            pageSizeOptions={["10", "20", "50"]}
          />
        </Flex>
        <AdminEditPopup
          id={selectedAdminID!}
          open={openEdit}
          setOpen={setOpenEdit}
        />
      </HandleQueryState>
    );
  }

  return <Alert message="Өгөгдөл байхгүй!" type="info" />;
};

export default AdminsTable;
