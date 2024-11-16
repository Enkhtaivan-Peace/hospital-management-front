"use client";
import { useQuery } from "@tanstack/react-query";
import React, { useRef, useState } from "react";
import { diagnoseService } from "./diagnose.service";
import { IDiagnoseDetailProps } from "./Diagnose.detail";
import HandleQueryState from "@/common/cache/HandleQueryState";
import {
  Alert,
  Button,
  Flex,
  Input,
  InputRef,
  Pagination,
  Popconfirm,
  Space,
  Table,
  TableColumnsType,
  TableColumnType,
  TableProps,
} from "antd";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import dayjs from "dayjs";
import { IDiagnose, IDiagnoseDetailPatientsRes } from "./_type";
import { usePagination } from "@/common/pagination/usePaginate";
import { SearchOutlined } from "@ant-design/icons";
import { FilterDropdownProps } from "antd/es/table/interface";
import Highlighter from "react-highlight-words";
import useSearch from "@/common/search/useSearch";
import SearchResultText from "@/common/search/SearchResultText";
import useTable from "@/common/table/useTable";
import { IPatient } from "../patient/_types";

export type TData = {
  key: React.Key;
} & IPatient;

export type DataIndex = keyof TData;

function DiagnoseDetailPatients({ id }: { id: number }) {
  const router = useRouter();
  const { page, limit, createPageURL } = usePagination();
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
    searchInput,
    setSearchText,
    setSearchedColumn,
    getColumnSearchProps,
  } = useTable({
    callback: (val) => setSearchResultText(val),
  });

  const handleEdit = (record: any) => {
    console.log("Edit record:", record);
    router.push("/admin/patients/" + record.id);
  };

  const handleDelete = (id: number) => {
    console.log("Delete record with ID:", id);
  };
  console.log("searchedColumn", searchedColumn);
  console.log("searchText", searchText);
  const {
    data: patientsData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: [
      "diagnoseDetailPatients",
      { id, page, limit, searchedColumn, searchText, doSearch },
    ],
    queryFn: async () => {
      const res = await diagnoseService.fetchDiagnosePatients({
        diagnoseId: id,
        page,
        limit,
        // filter: {
        //   type: searchedColumn as keyof IPatient,
        //   val: searchText,
        // },
        search: searchText,
        fieldName: searchedColumn as keyof IPatient,
      });
      return res;
    },
  });

  if (patientsData?.data?.patients?.data) {
    const modifiedData = patientsData?.data?.patients?.data.map(
      (item: IPatient, index: number) => ({
        ...item,
        rowId: index + 1 + (page - 1) * limit,
      })
    );

    const columns: TableColumnsType<any> = [
      {
        title: "№",
        dataIndex: "rowId",
        key: "rowId",
      },
      {
        title: "Нэр",
        dataIndex: "name",
        key: "name",
        ...getColumnSearchProps("name"),
      },
      {
        title: "Регистерийн дугаар",
        dataIndex: "registerNumber",
        key: "registerNumber",
        ...getColumnSearchProps("registerNumber"),
      },
      {
        title: "Хаяг",
        dataIndex: "address",
        key: "address",
      },
      {
        title: "Хяналтад орсон эсэх",
        dataIndex: "isInControl",
        key: "isInControl",
        render: (text: boolean) => (text ? "Тийм" : "Үгүй"),
      },
      {
        title: "Тайлбар",
        dataIndex: "desc",
        key: "desc",
        render: (text: string) =>
          text?.length > 20 ? `${text.substring(0, 20)}...` : text,
      },
      {
        title: "Үүсгэсэн огноо",
        dataIndex: "createdAt",
        key: "createdAt",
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
            <Popconfirm
              title="Энэ зүйлийг устгах уу?"
              onConfirm={() => handleDelete(record.id)}
              okText="Тийм"
              cancelText="Үгүй"
            >
              <Button type="link" danger>
                устгах
              </Button>
            </Popconfirm>
          </span>
        ),
      },
    ];

    return (
      <HandleQueryState
        data={patientsData.data?.patients}
        msg={patientsData.message}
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
        <Flex justify="flex-end" align="center" style={{ paddingTop: "20px" }}>
          <Pagination
            current={page}
            pageSize={limit}
            total={patientsData.data?.patients?.paginate.total || 0}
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

export default DiagnoseDetailPatients;
