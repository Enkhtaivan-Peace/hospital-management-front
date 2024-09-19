import React from "react";
import {
  Table,
  Button,
  Space,
  Pagination,
  Flex,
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
import { CloudUploadOutlined } from "@ant-design/icons";
import useTable from "@/common/table/useTable";
import PatientInControl from "./PatientInControl";

const PatientsTable = ({
  isChosen,
  callback,
}: {
  isChosen?: boolean;
  callback?: (data: any) => void;
}) => {
  const router = useRouter();
  const { search, page, limit, urlParams, createPageURL, setUrl } =
    usePagination();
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
    page,
    limit,
    items: { doSearch, searchText, searchedColumn },
  });

  const handleChoose = (record: IPatient) => {
    console.log("Selected patient data:", record);

    // setAdminGlobalItems((prev: any) => ({
    //   ...prev,
    //   chosenPatient: record,
    // }));
    callback && callback(record);
  };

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
        width: 50,
      },
      {
        title: "Овог нэр",
        dataIndex: "name",
        key: "name",
        width: 250,

        ...getColumnSearchProps("name"),
        render: (text: string, record: IPatient) => {
          return (
            <span className={record.visitedDates == null ? "success-row" : ""}>
              {text}
            </span>
          );
        },
      },
      {
        title: "Регистрийн дугаар",
        dataIndex: "registerNumber",
        key: "registerNumber",
        width: 180,
        ...getColumnSearchProps("registerNumber"),
      },
      {
        title: "Утас",
        dataIndex: "phone",
        key: "phone",
        width: 120,
        ...getColumnSearchProps("phone"),
        render: (text: string) => {
          return text ?? "-";
        },
      },
      {
        title: "Хяналтад орсон эсэх",
        dataIndex: "isInControl",
        key: "isInControl",
        width: 170,
        render: (_: any, record: IPatient) => (
          <PatientInControl
            isListFetch={true}
            id={record.id}
            isInControl={record.isInControl}
          />
        ),
      },

      {
        title: "хаяг",
        dataIndex: "address",
        key: "address",
        width: 270,
        render: (text: string) => {
          return text?.length > 20 ? `${text?.substring(0, 30)}...` : text;
        },
      },
      {
        title: "Үүсгэсэн огноо",
        dataIndex: "createdAt",
        key: "createdAt",
        width: 135,
        render: (text: string) => dayjs(text).format("YYYY-MM-DD"),
      },
      {
        title: "Үйлдэлүүд",
        key: "actions",
        render: (_: any, record: IPatient) => (
          <Space>
            {isChosen && (
              <>
                <Button
                  type="link"
                  size="small"
                  onClick={() => handleChoose(record)}
                  icon={<CloudUploadOutlined />}
                >
                  сонгох
                </Button>
                |
              </>
            )}
            <Button
              type="link"
              onClick={() => router.push("/admin/patients/" + record.id)}
            >
              дэлгэрэнгүй
            </Button>
            {/* <Popconfirm
              title="Энэ үйлчлүүлэгчийг устгахдаа итгэлтэй байна уу?"
              onConfirm={() => console.log(record.id)}
              okText="тийм"
              cancelText="үгүй"
            >
              <Button type="link" danger>
                устгах
              </Button>
            </Popconfirm> */}
          </Space>
        ),
      },
    ];

    const rowClassName = (record: IPatient) => {
      return record.visitedDates == null ? "success-row" : "";
    };
    return (
      <HandleQueryState
        data={patientsRes?.data}
        msg={patientsRes?.message}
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
            total={patientsRes?.paginate?.total || 0}
            onChange={createPageURL}
            showSizeChanger
            pageSizeOptions={["1", "2", "3", "10"]}
          />
        </Flex>
      </HandleQueryState>
    );
  }
  return <Alert message="Өгөгдөл байхгүй!" type="info" />;
};

export default PatientsTable;
