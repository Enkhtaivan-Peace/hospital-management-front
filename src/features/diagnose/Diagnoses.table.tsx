"use client";
import React, { useState } from "react";
import {
  Table,
  Spin,
  Alert,
  Button,
  Popconfirm,
  Pagination,
  Flex,
  Space,
  Input,
} from "antd";
import { useQuery } from "@tanstack/react-query";
import { diagnoseService } from "./diagnose.service";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import dayjs from "dayjs";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { usePagination } from "@/common/pagination/usePaginate";
import { SearchOutlined } from "@ant-design/icons";
import useSearch from "@/common/search/useSearch";
function DiagnosesTable() {
  const router = useRouter();
  const { search, page, limit, urlParams, createPageURL } = usePagination();
  const { handleSearch, searchTerm, deleteParam } = useSearch();
  const [doSearch, setDoSearch] = useState<boolean>(false);
  const [searchResetLoading, setSearchResetLoading] = useState<boolean>(false);
  const [searchResultText, setSearchResultText] = useState<string | null>(null);
  const {
    data: diagnosesRes,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["diagnoses", { page, limit, doSearch }],
    queryFn: async () => {
      const res = await diagnoseService.fetchDiagnoses({
        search: urlParams.search,
        page: urlParams.page,
        limit: urlParams.limit,
      });
      return res;
    },
  });

  const handleEdit = (record: any) => {
    console.log("Edit record:", record);
    router.push("/admin/diagnose/" + record.id);
  };

  const handleDelete = (id: number) => {
    console.log("Delete record with ID:", id);
  };

  const doSearchFunc = () => {
    setDoSearch((prev) => !prev);
    setSearchResultText(searchTerm ?? "");
  };

  const handleResetSearch = async () => {
    setSearchResetLoading(true);
    await deleteParam("search");
    setTimeout(() => {
      setDoSearch((prev) => !prev);
    }, 500);
    setTimeout(() => {
      setSearchResetLoading(false);
    }, 600);
    setTimeout(() => {
      setSearchResultText(null);
    }, 700);
  };

  if (diagnosesRes?.data) {
    const modifiedData = diagnosesRes.data.map((item, index) => ({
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
        title: "Нэр",
        dataIndex: "name",
        key: "name",
      },
      {
        title: "Тайлбар",
        dataIndex: "description",
        key: "description",
        render: (text: string) => {
          const dta = text.length > 20 ? `${text.substring(0, 20)}...` : text;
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
          <span>
            <Button type="link" onClick={() => handleEdit(record)}>
              дэлгэрэнгүй
            </Button>
            {/* <Popconfirm
              title="Are you sure delete this item?"
              onConfirm={() => handleDelete(record.id)}
              okText="Yes"
              cancelText="No"
            >
              <Button type="link" danger>
                устгах
              </Button>
            </Popconfirm> */}
          </span>
        ),
      },
    ];

    return (
      <HandleQueryState
        data={diagnosesRes.data}
        msg={diagnosesRes?.message}
        isLoading={isLoading}
        isError={isError}
        error={error}
      >
        <Flex gap={10}>
          <Input
            placeholder="Хайх онош..."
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
          <Flex gap={10} align="center">
            <p>"{searchResultText.toUpperCase()}" хайлтад тохирох илэрцүүд:</p>
            <Button
              type="dashed"
              size="small"
              danger
              onClick={handleResetSearch}
              loading={searchResetLoading}
            >
              хайлтыг болиулах
            </Button>
          </Flex>
        )}
        <Table
          columns={columns}
          dataSource={modifiedData}
          rowKey="rowId"
          pagination={false}
          locale={{
            emptyText: "Өгөгдөл байхгүй!",
          }}
        />
        <Flex justify="flex-end" align="center" style={{ paddingTop: "20px" }}>
          <Pagination
            current={page}
            pageSize={limit}
            total={diagnosesRes.paginate?.total || 0}
            onChange={createPageURL}
            showSizeChanger
            pageSizeOptions={["1", "2", "3"]}
          />
        </Flex>
      </HandleQueryState>
    );
  }

  return <Alert message="Өгөгдөл байхгүй!" type="info" />;
}

export default DiagnosesTable;
