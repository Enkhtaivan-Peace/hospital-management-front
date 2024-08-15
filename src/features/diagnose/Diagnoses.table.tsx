"use client";
import React from "react";
import { Table, Spin, Alert, Button, Popconfirm, Pagination, Flex } from "antd";
import { useQuery } from "@tanstack/react-query";
import { diagnoseService } from "./diagnose.service";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import dayjs from "dayjs";
import HandleQueryState from "@/common/cache/HandleQueryState";

function DiagnosesTable() {
  const router = useRouter();
  const pathname = usePathname();
  const searchPrms = useSearchParams();
  const search = searchPrms.get("search");
  const page = Number(searchPrms.get("page")) || 1;
  const limit = Number(searchPrms.get("limit")) || 3;

  const urlParams = {
    search,
    page,
    limit,
  };

  const {
    data: diagnosesRes,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["diagnoses", { search, page, limit }],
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

  const createPageURL = (newPage: number, newSize: number) => {
    const params = new URLSearchParams(searchPrms);
    params.set("page", newPage.toString());
    params.set("limit", newSize.toString());
    const url = `${pathname}?${params.toString()}`;
    router.push(url);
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
      <HandleQueryState isLoading={isLoading} isError={isError} error={error}>
        <Table
          columns={columns}
          dataSource={modifiedData}
          rowKey="rowId"
          pagination={false}
        />
        <Flex justify="flex-end" align="center" style={{ paddingTop: "20px" }}>
          <Pagination
            current={page}
            pageSize={limit}
            total={diagnosesRes.paginate?.total || 0}
            onChange={createPageURL} // Pass page and size to createPageURL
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
