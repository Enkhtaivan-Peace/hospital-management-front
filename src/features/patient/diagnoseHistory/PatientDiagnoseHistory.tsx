"use client";
import React, { useState } from "react";
import {
  usePatientDiagnoseHistories,
  usePatientTanHistories,
} from "../patient.query";
import { usePagination } from "@/common/pagination/usePaginate";
import useSearch from "@/common/search/useSearch";
import useTable from "@/common/table/useTable";
import { useParams } from "next/navigation";
import HandleQueryState from "@/common/cache/HandleQueryState";
import SearchResultText from "@/common/search/SearchResultText";
import {
  TableColumnsType,
  Space,
  Button,
  Table,
  Flex,
  Pagination,
  Alert,
} from "antd";
import {
  EyeOutlined,
  DeleteOutlined,
  EditOutlined,
  PlusCircleOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import {
  IPatient,
  IPatientDiagnoseHistory,
  IPatientTanHistory,
} from "../_types";
import PatientDiagnoseHistoryDetailModal from "./PatientDiagnoseHistoryDetail.modal";
import { subStr } from "@/common/string/string";
import PDiagnoseHistoryDeleteModal from "./PDiagnoseHistoryDelete.modal";
import EuroDiagnoseModal from "./EuroDiagnose.modal";
function PatientDiagnoseHistory() {
  const [showPatientTanHistoryDetail, setShowPatientDiagnoseHistoryDetail] =
    useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEuroSelectModal, setShowEuroSelectModal] = useState(false);
  const [selectedDiagnoseHistory, setSelectedDiagnoseHistory] =
    useState<IPatientDiagnoseHistory>();

  const { id } = useParams();

  // const { search, page, limit, urlParams, createPageURL, setUrl } =
  //   usePagination();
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

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const {
    data: patientTanHistoriesRes,
    isLoading,
    isError,
    error,
  } = usePatientDiagnoseHistories({
    patientId: +id,
    page,
    limit,
    items: { doSearch, searchText, searchedColumn },
  });

  if (patientTanHistoriesRes?.data) {
    const modifiedData = patientTanHistoriesRes.data.map((item, index) => ({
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
        title: "Уламжлалт онош нэр",
        dataIndex: ["diagnose", "name"],
        key: "tan",
        width: 280,
        render: (text: string) => <span>{text}</span>,
      },
      {
        title: "Европ онош нэр",
        dataIndex: ["diagnoseEurope", "name"],
        key: "tan",
        width: 280,
        render: (text: string, record: any) => {
          const editBtn = text === "европ онош байхгүй";

          return (
            <span>
              {text}{" "}
              {editBtn ? (
                <Button
                  type="text"
                  icon={<PlusCircleOutlined />}
                  onClick={() => {
                    setSelectedDiagnoseHistory(record);
                    setShowEuroSelectModal(true);
                  }}
                />
              ) : (
                ""
              )}
            </span>
          );
        },
      },
      {
        title: "Тайлбар",
        dataIndex: "desc",
        key: "desc",
        width: 350,
        render: (text: string, record: any) =>
          text ? (
            <div dangerouslySetInnerHTML={{ __html: subStr(text, 10) }} />
          ) : (
            <span>Тайлбар байхгүй</span>
          ),
      },
      {
        title: "огноо",
        dataIndex: "createdAt",
        key: "createdAt",
        width: 200,
        render: (text: string) => dayjs(text).format("YYYY-MM-DD"),
      },
      {
        title: "Үйлдэлүүд",
        key: "actions",
        width: 100,
        render: (_: any, record: IPatientDiagnoseHistory) => (
          <Flex gap={5}>
            <Button
              type="link"
              onClick={() => {
                setSelectedDiagnoseHistory(record);
                setShowPatientDiagnoseHistoryDetail(true);
              }}
              icon={<EyeOutlined />}
            />
            {/* <Button
              type="link"
              onClick={() => {
                setSelectedDiagnoseHistory(record);
                setShowPatientDiagnoseHistoryDetail(true);
              }}
              icon={<EditOutlined />}
            /> */}
            <Button
              type="link"
              onClick={() => {
                setSelectedDiagnoseHistory(record);
                setShowDeleteModal(true);
              }}
              danger
              icon={<DeleteOutlined />}
            />
          </Flex>
        ),
      },
    ];

    return (
      <HandleQueryState
        data={patientTanHistoriesRes?.data}
        msg={patientTanHistoriesRes?.message}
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
        {patientTanHistoriesRes?.data.length > 0 && (
          <Flex vertical>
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
            <Flex
              justify="flex-end"
              align="center"
              style={{ paddingTop: "20px" }}
            >
              <Pagination
                current={page}
                pageSize={limit}
                total={patientTanHistoriesRes?.paginate?.total || 0}
                onChange={(page, pageSize) => {
                  setPage(page);
                  setLimit(pageSize);
                }}
                // showSizeChanger
                pageSizeOptions={["10", "100"]}
              />
            </Flex>
            <PatientDiagnoseHistoryDetailModal
              open={showPatientTanHistoryDetail}
              setOpen={setShowPatientDiagnoseHistoryDetail}
              diagnoseHistory={selectedDiagnoseHistory!}
            />
            <PDiagnoseHistoryDeleteModal
              open={showDeleteModal}
              setOpen={setShowDeleteModal}
              diagnoseHistory={selectedDiagnoseHistory!}
            />
            <EuroDiagnoseModal
              open={showEuroSelectModal}
              setOpen={setShowEuroSelectModal}
              diagnoseHistory={selectedDiagnoseHistory!}
            />
          </Flex>
        )}
      </HandleQueryState>
    );
  }
  return <Alert message="Өгөгдөл байхгүй!" type="info" />;
}

export default PatientDiagnoseHistory;
