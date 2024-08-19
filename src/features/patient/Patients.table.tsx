import React from "react";
import {
  Table,
  Button,
  Space,
  Popconfirm,
  Pagination,
  Flex,
  Input,
  Alert,
  TableColumnsType,
} from "antd";
import { usePatients } from "./patient.query";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import { IPatient } from "./_types";
import { usePagination } from "@/common/pagination/usePaginate";
import useSearch from "@/common/search/useSearch";
import HandleQueryState from "@/common/cache/HandleQueryState";
import SearchResultText from "@/common/search/SearchResultText";
import { SearchOutlined } from "@ant-design/icons";
import { TData } from "../diagnose/Diagnose.detail.patients";
import useTable from "@/common/table/useTable";

const PatientsTable = () => {
  const router = useRouter();
  const { urlParams, createPageURL } = usePagination();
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

  const {
    data: patientsRes,
    isLoading,
    isError,
    error,
  } = usePatients({
    urlParams: {
      search: urlParams.search,
      page: urlParams.page + "",
      limit: urlParams.limit + "",
    },
    items: { doSearch, urlParams, searchText, searchedColumn },
  });
  console.log();
  if (patientsRes?.data) {
    const modifiedData = patientsRes.data.map((item, index) => ({
      ...item,
      rowId: index + 1 + (Number(urlParams.page) - 1) * Number(urlParams.limit),
    }));
    const columns: TableColumnsType<any> = [
      {
        title: "№",
        dataIndex: "rowId",
        key: "rowId",
      },
      {
        title: "Овог нэр",
        dataIndex: "name",
        key: "name",
        ...getColumnSearchProps("name"),
      },
      {
        title: "Регистрийн дугаар",
        dataIndex: "registerNumber",
        key: "registerNumber",
        ...getColumnSearchProps("registerNumber"),
      },
      {
        title: "Хяналтад орсон эсэх",
        dataIndex: "isInControl",
        key: "isInControl",
        render: (text: boolean) => (text ? "Тийм" : "Үгүй"),
      },
      {
        title: "хаяг",
        dataIndex: "address",
        key: "address",
      },
      {
        title: "Үүсгэсэн огноо",
        dataIndex: "createdAt",
        key: "createdAt",
        render: (text: string) => dayjs(text).format("YYYY-MM-DD"),
      },
      {
        title: "Үйлдэлүүд",
        key: "actions",
        render: (_: any, record: IPatient) => (
          <Space>
            <Button
              type="link"
              onClick={() => router.push("/admin/patients/" + record.id)}
            >
              дэлгэрэнгүй
            </Button>
            <Popconfirm
              title="Энэ үйлчлүүлэгчийг устгахдаа итгэлтэй байна уу?"
              onConfirm={() => console.log(record.id)}
              okText="тийм"
              cancelText="үгүй"
            >
              <Button type="link" danger>
                устгах
              </Button>
            </Popconfirm>
          </Space>
        ),
      },
    ];

    return (
      <HandleQueryState
        data={patientsRes?.data}
        msg={patientsRes?.message}
        isLoading={isLoading}
        isError={isError}
        error={error}
      >
        {/* <Flex gap={10}>
          <Input
            placeholder="оношийн нэрээр..."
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
        </Flex> */}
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
        />
        <Flex justify="flex-end" align="center" style={{ paddingTop: "20px" }}>
          <Pagination
            current={+urlParams.page}
            pageSize={+urlParams.limit}
            total={patientsRes?.paginate?.total || 0}
            onChange={createPageURL}
            showSizeChanger
            pageSizeOptions={["1", "2", "3"]}
          />
        </Flex>
      </HandleQueryState>
    );
  }
  return <Alert message="Өгөгдөл байхгүй!" type="info" />;
};

export default PatientsTable;
