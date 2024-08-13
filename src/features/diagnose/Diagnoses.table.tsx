"use client";
import React, { useEffect, useState } from "react";
import { Table, Spin, Alert } from "antd";
import { useQuery } from "@tanstack/react-query";
import { diagnoseService } from "./diagnose.service";
import { useSearchParams } from "next/navigation";
import usePaginate from "@/common/pagination/usePaginate";

function DiagnosesTable() {
  const [currentPage, setCurrentPage] = useState<number>(1); // State for current page
  const [pageSize, setPageSize] = useState<number>(1);
  const searchPrms = useSearchParams();
  const search = searchPrms.get("search");
  const page = searchPrms?.get("page") || "1";
  const limit = searchPrms?.get("limit") || "10";

  const urlParams = {
    search,
    page,
    limit,
  };
  const [searchParams, setSearchParams] = useState<TSearchParams>(urlParams);
  useEffect(() => {
    setSearchParams(urlParams);
  }, [searchPrms]);

  // САНАМЖ:
  // заавал setState - ээр дамжсан утгыг  cache key - рүү дамжуулж хадгалах хэрэгтэй
  const {
    data: diagnosesRes,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["diagnoses", { page: searchParams }, currentPage, pageSize],
    queryFn: async () => {
      const res = await diagnoseService.fetchDiagnoses({
        search: searchParams.search,
        page: currentPage,
        limit: pageSize,
      });
      return res;
    },
  });

  if (isLoading) {
    return <Spin tip="Loading..." />;
  }

  if (isError) {
    return <Alert message="Error" description={String(error)} type="error" />;
  }

  if (diagnosesRes?.data) {
    console.log(diagnosesRes);
    const modifiedData = diagnosesRes.data.map((item, index) => ({
      ...item,
      id: index + 1, // Assign a new ID based on the index
    }));
    const columns = [
      {
        title: "ID",
        dataIndex: "id",
        key: "id",
      },
      {
        title: "Name",
        dataIndex: "name",
        key: "name",
      },
      {
        title: "Description",
        dataIndex: "description",
        key: "description",
      },
      {
        title: "Created At",
        dataIndex: "createdAt",
        key: "createdAt",
      },
      {
        title: "Updated At",
        dataIndex: "updatedAt",
        key: "updatedAt",
      },
    ];

    return (
      <Table
        columns={columns}
        dataSource={modifiedData}
        rowKey="id"
        pagination={{
          current: currentPage,
          pageSize: diagnosesRes.paginate?.limit,
          total: diagnosesRes.paginate?.pageCount,
          onChange: (page, size) => {
            setCurrentPage(page); // Update current page
            if (size) {
              setPageSize(size); // Update page size if changed
            }
          },
        }}
      />
    );
  }

  return <Alert message="Өгөгдөл байхгүй!" type="info" />;
}

export default DiagnosesTable;
