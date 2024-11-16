"use client";
import { useQuery } from "@tanstack/react-query";
import React, { useRef, useState } from "react";
import { diagnoseEuropeService } from "./diagnoseEurope.service";
import { IDiagnoseDetailProps } from "./DiagnoseEurope.detail";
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
import { IPatient } from "../patient/_types";

type TData = {
  key: React.Key;
} & IPatient;

type DataIndex = keyof TData;

function DiagnoseEuropeDetailPatients({ id }: { id: number }) {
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

  const [searchText, setSearchText] = useState("");
  const [searchedColumn, setSearchedColumn] = useState("");
  const searchInput = useRef<InputRef>(null);

  const handleSearch = (
    selectedKeys: string[],
    confirm: FilterDropdownProps["confirm"],
    dataIndex: DataIndex
  ) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
    setSearchResultText(selectedKeys[0]);
  };

  const handleReset = (clearFilters: () => void) => {
    clearFilters();
    setSearchText("");
  };

  const handleEdit = (record: any) => {
    console.log("Edit record:", record);
    router.push("/admin/patient/" + record.id); // Update the path if needed
  };

  const handleDelete = (id: number) => {
    console.log("Delete record with ID:", id);
  };

  const getColumnSearchProps = (
    dataIndex: DataIndex
  ): TableColumnType<TData> => ({
    filterDropdown: ({
      setSelectedKeys,
      selectedKeys,
      confirm,
      clearFilters,
      close,
    }) => (
      <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
        <Input
          ref={searchInput}
          placeholder={`${dataIndex} шүүх`}
          value={selectedKeys[0]}
          onChange={(e) =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={() =>
            handleSearch(selectedKeys as string[], confirm, dataIndex)
          }
          style={{ marginBottom: 8, display: "block" }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() =>
              handleSearch(selectedKeys as string[], confirm, dataIndex)
            }
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90 }}
          >
            шүүлт хий
          </Button>
          <Button
            onClick={() => clearFilters && handleReset(clearFilters)}
            size="small"
            style={{ width: 90 }}
          >
            цэвэрлэх
          </Button>
          <Button
            type="link"
            size="small"
            onClick={() => {
              close();
            }}
          >
            хаах
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered: boolean) => (
      <SearchOutlined style={{ color: filtered ? "#1677ff" : undefined }} />
    ),
    // onFilter: (value, record: any) => {
    //   return record[dataIndex]
    //     .toString()
    //     .toLowerCase()
    //     .includes((value as string).toLowerCase());
    // },
    onFilterDropdownOpenChange: (visible) => {
      if (visible) {
        setTimeout(() => searchInput.current?.select(), 100);
      }
    },
    render: (text) =>
      searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{ backgroundColor: "#ffc069", padding: 0 }}
          searchWords={[searchText]}
          autoEscape
          textToHighlight={text ? text.toString() : ""}
        />
      ) : (
        text
      ),
  });

  const {
    data: patientsData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: [
      "diagnoseEuropeDetailPatients",
      { id, page, limit, searchedColumn, searchText, doSearch },
    ],
    queryFn: async () => {
      const res = await diagnoseEuropeService.fetchDiagnosePatients({
        diagnoseId: id,
        page,
        limit,
        filter: {
          type: searchedColumn as keyof IPatient,
          val: searchText,
        },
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

    const columns: TableColumnsType<TData> = [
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
        title: "Хяналтад буй эсэх",
        dataIndex: "isInControl",
        key: "isInControl",
        render: (text: boolean) => (text ? "Тийм" : "Үгүй"),
      },
      {
        title: "Тайлбар",
        dataIndex: "desc",
        key: "desc",
        render: (text: string) =>
          text.length > 20 ? `${text.substring(0, 20)}...` : text,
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

export default DiagnoseEuropeDetailPatients;
