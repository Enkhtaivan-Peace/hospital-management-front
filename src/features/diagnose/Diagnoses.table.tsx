"use client";
import React, { useEffect, useState } from "react";
import { Table, Spin, Alert } from "antd";
import { useQuery } from "@tanstack/react-query";
import { diagnoseService } from "./diagnose.service";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function DiagnosesTable() {
  const router = useRouter();
  const pathname = usePathname();
  const searchPrms = useSearchParams();
  const search = searchPrms.get("search");
  const page = Number(searchPrms.get("page")) || 1; // Use Number to ensure it's a number
  const limit = Number(searchPrms.get("limit")) || 1; // Use a default limit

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

  // Handle loading state
  if (isLoading) {
    return <Spin tip="Loading..." />;
  }

  // Handle error state
  if (isError) {
    return <Alert message="Error" description={String(error)} type="error" />;
  }

  // If there's data
  if (diagnosesRes?.data) {
    const modifiedData = diagnosesRes.data.map((item, index) => ({
      ...item,
      id: index + 1 + (page - 1) * limit, // Adjust ID based on pagination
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

    const createPageURL = (newPage: number) => {
      if (page === newPage) return; // Prevent URL change if the page is the same
      const params = new URLSearchParams(searchPrms);
      params.set("page", newPage.toString());
      params.set("limit", limit.toString()); // Keep the same limit
      const url = `${pathname}?${params.toString()}`;
      router.push(url); // Use router to change the URL
    };

    return (
      <Table
        columns={columns}
        dataSource={modifiedData}
        rowKey="id"
        pagination={{
          current: page,
          pageSize: limit,
          total: diagnosesRes.paginate?.total || 0, // Use total from pagination response
          onChange: (newPage, newSize) => {
            // console.log(`newPage: ${newPage} - newSize: ${newSize}`);
            createPageURL(newPage); // Update the URL with the new page
          },
        }}
      />
    );
  }

  return <Alert message="Өгөгдөл байхгүй!" type="info" />;
}

export default DiagnosesTable;
