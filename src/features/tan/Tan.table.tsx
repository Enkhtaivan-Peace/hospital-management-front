"use client";
import React, { useState } from "react";
import { Table, Alert, Button, Pagination, Flex, Input } from "antd";
import dayjs from "dayjs";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { usePagination } from "@/common/pagination/usePaginate";
import { SearchOutlined } from "@ant-design/icons";
import useSearch from "@/common/search/useSearch";
import SearchResultText from "@/common/search/SearchResultText";
import { useTans } from "./tan.query";
import useTable from "@/common/table/useTable";
import TanDeleteModal from "./TanDelete.Modal";
import TanDetailModal from "./TanDetail.modal";
import TanEditModal from "./TanEdit.Modal";
import { ITan } from "./_type";
function TansTable() {
  const { search, page, limit, urlParams, createPageURL } = usePagination();
  const {
    handleSearch,
    searchTerm,
    doSearch,
    setDoSearch,
    searchResultText,
    setSearchResultText,
    doSearchFunc,
  } = useSearch();

  const {
    searchText,
    searchedColumn,
    searchInput,
    setSearchText,
    setSearchedColumn,
    getColumnSearchProps,
  } = useTable({
    callback: (val) => setSearchResultText(val),
  });

  const {
    data: tansRes,
    isLoading,
    isError,
    error,
  } = useTans({
    page,
    limit,
    items: { searchText: urlParams.search },
    doSearch,
  });

  const [showTanDetailModal, setShowTanDetailModal] = useState(false);
  const [showTanEditModal, setShowTanEditModal] = useState(false);
  const [showTanDeleteModal, setShowTanDeleteModal] = useState(false);
  const [selectedTan, setSelectedTan] = useState<ITan>();

  if (tansRes?.data) {
    const modifiedData = tansRes.data.map((item, index) => ({
      ...item,
      rowId: index + 1 + (page - 1) * limit,
    }));

    const columns = [
      {
        title: "№",
        dataIndex: "rowId",
        key: "rowId",
      },
      {
        title: "Тангийн нэр",
        dataIndex: "name",
        key: "name",
      },
      {
        title: "Тайлбар",
        dataIndex: "desc",
        key: "description",
        render: (text: string) => {
          const dta = text?.length > 20 ? `${text?.substring(0, 20)}...` : text;
          return <div dangerouslySetInnerHTML={{ __html: dta }} />;
        },
      },
      {
        title: "Үүсгэсэн огноо",
        dataIndex: "createdAt",
        key: "createdAt",
        render: (date: string) => dayjs(date).format("YYYY-MM-DD"),
      },
      {
        title: "Өөрчлөлт оруулсан огноо",
        dataIndex: "updatedAt",
        key: "updatedAt",
        render: (date: string) => dayjs(date).format("YYYY-MM-DD"),
      },
      {
        title: "Үйлдлүүд",
        key: "actions",
        render: (_: any, record: any) => (
          <Flex gap={10}>
            <Button
              type="link"
              onClick={() => {
                setShowTanDetailModal(true);
                setSelectedTan(record);
              }}
            >
              дэлгэрэнгүй
            </Button>
            <Button
              type="link"
              onClick={() => {
                setShowTanEditModal(true);
                setSelectedTan(record);
              }}
              style={{ color: "green" }}
            >
              засах
            </Button>
            <Button
              type="link"
              onClick={() => {
                setShowTanDeleteModal(true);
                setSelectedTan(record);
              }}
              danger
            >
              устгах
            </Button>
          </Flex>
        ),
      },
    ];

    return (
      <HandleQueryState
        data={tansRes?.data}
        msg={tansRes?.message}
        isLoading={isLoading}
        isError={isError}
        error={error}
      >
        <Flex gap={10}>
          <Input
            placeholder="тангийн нэрээр..."
            onChange={(e) => handleSearch(e.target.value)}
            style={{ width: 200 }}
          />
          <Button
            type="primary"
            icon={<SearchOutlined />}
            onClick={doSearchFunc}
          >
            Хайх
          </Button>
        </Flex>
        {searchResultText && (
          <SearchResultText
            text={searchResultText}
            setDoSearch={setDoSearch}
            setSearchResultText={setSearchResultText}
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
        <Flex justify="flex-end" align="center" style={{ paddingTop: "20px" }}>
          <Pagination
            current={page}
            pageSize={limit}
            total={tansRes?.paginate?.total || 0}
            onChange={createPageURL}
            showSizeChanger
            pageSizeOptions={["1", "2", "3"]}
          />
        </Flex>

        <TanDetailModal
          open={showTanDetailModal}
          setOpen={setShowTanDetailModal}
          tan={selectedTan!}
        />
        <TanEditModal
          open={showTanEditModal}
          setOpen={setShowTanEditModal}
          tan={selectedTan!}
        />
        <TanDeleteModal
          open={showTanDeleteModal}
          setOpen={setShowTanDeleteModal}
          tan={selectedTan!}
        />
      </HandleQueryState>
    );
  }

  return <Alert message="Өгөгдөл байхгүй!" type="info" />;
}

export default TansTable;
