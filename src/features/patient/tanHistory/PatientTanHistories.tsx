"use client";
import React, { useState } from "react";
import { usePatientTanHistories } from "../patient.query";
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
  Collapse,
  Tabs,
} from "antd";
import { EyeOutlined, PlusCircleOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import { IPatient, IPatientTanHistory, TDaruulga, TTanTime } from "../_types";
import PatientTanHistoryDetailModal from "./PatientTanHistoryDetail.modal";
const { Panel } = Collapse;
import { displayJson } from "@/common/utils";
import PatientTanHistoryAddDescModal from "./PatientTanHistoryAddDesc.modal";
import PTanHistoryTabPane from "./PTanHistoryTabPane";

function PatientTanHistories() {
  const [showPatientTanHistoryDetail, setShowPatientTanHistoryDetail] =
    useState(false);
  const [selectedTanHistory, setSelectedTanHistory] =
    useState<IPatientTanHistory>();
  const [showAddTanDescModal, setShowAddTanDescModal] = useState(false);

  const { id } = useParams();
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

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  function handleChangePagination(page: number, pageSize: number) {
    setCurrentPage(page);
    setPageSize(pageSize);
  }
  const {
    data: patientTanHistoriesRes,
    isLoading,
    isError,
    error,
  } = usePatientTanHistories({
    patientId: +id,
    page: currentPage,
    limit: pageSize,
    items: { doSearch: false, searchText: "", searchedColumn: "" },
  });

  if (typeof window === "undefined") {
    return null;
  }

  if (patientTanHistoriesRes?.data) {
    const modifiedData = Object.entries(patientTanHistoriesRes.data).flatMap(
      ([date, records]) =>
        records.map((record, index) => ({
          ...record,
          rowId: index + 1 + (currentPage - 1) * pageSize,
          createdAt: dayjs(record.createdAt).format("YYYY-MM-DD"),
        }))
    );

    const columns: TableColumnsType<any> = [
      {
        title: "№",
        dataIndex: "rowId",
        key: "rowId",
        width: 50,
      },
      {
        title: "Тангийн нэр",
        dataIndex: ["tan", "name"],
        key: "tan",
        width: 280,
        render: (text: string) => <span>{text}</span>,
      },
      {
        title: "Тайлбар",
        dataIndex: "desc",
        key: "desc",
        width: 350,
        render: (text: string, record: any) =>
          text ? (
            <div dangerouslySetInnerHTML={{ __html: text }} />
          ) : (
            // record.render(text)
            <span>Мэдээлэл байхгүй</span>
          ),
      },
      {
        title: "тан авсан огноо",
        dataIndex: "createdAt",
        key: "createdAt",
        width: 200,
        render: (text: string) => dayjs(text).format("YYYY-MM-DD"),
      },
      {
        title: "Үйлдэлүүд",
        key: "actions",
        width: 100,
        render: (_: any, record: IPatientTanHistory) => (
          <Space>
            <Button
              type="link"
              onClick={() => {
                setSelectedTanHistory(record);
                setShowPatientTanHistoryDetail(true);
              }}
            >
              <EyeOutlined />
            </Button>
          </Space>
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

        {Object.keys(patientTanHistoriesRes?.data!).length > 0 && (
          <Flex vertical style={{ width: "100%" }}>
            <Collapse accordion>
              {Object.entries(patientTanHistoriesRes.data).map(
                ([date, records]) => (
                  <Panel header={dayjs(date).format("YYYY-MM-DD")} key={date}>
                    <Tabs type="card" items={[
                          {
                            label: "1-р 15 хоногт",
                            key: "1",
                            children: (
                              <PTanHistoryTabPane
                                records={records.filter((record) => record.rangeType === "1")}
                              />
                            ),
                          },
                          {
                            label: "2-р 15 хоногт",
                            key: "2",
                            children: (
                              <PTanHistoryTabPane
                                records={records.filter((record) => record.rangeType === "2")}
                              />
                            ),
                          },
                        ]}            
                    />
                    {/* <Table
                      dataSource={records}
                      pagination={false}
                      rowKey="id"
                      locale={{
                        emptyText: "Өгөгдөл байхгүй!",
                      }}
                    >
                      <Table.Column
                        title="Тангийн нэр"
                        dataIndex={["tan", "name"]}
                        key="tanId"
                        render={(text: any) => <span>{text}</span>} // Adjust rendering as necessary
                      />
                      <Table.Column
                        title="Тайлбар"
                        dataIndex="desc"
                        key="desc"
                        render={(text: string, record: IPatientTanHistory) =>
                          text ? (
                            <div dangerouslySetInnerHTML={{ __html: text }} />
                          ) : (
                            <span>
                              Мэдээлэл байхгүй{" "}
                              <Button
                                type="text"
                                icon={<PlusCircleOutlined />}
                                onClick={() => {
                                  setSelectedTanHistory(record);
                                  setShowAddTanDescModal(true);
                                }}
                              />{" "}
                            </span>
                          )
                        }
                      />
                      <Table.Column
                        title="15 хоног"
                        dataIndex="rangeType"
                        key="rangeType"
                        render={(rangeType: string) => {
                          return rangeType === "1"
                            ? "1-р 15 хоног"
                            : "2-р 15 хоног";
                        }}
                      />
                      <Table.Column
                        title="цаг"
                        dataIndex="tanTime"
                        key="tanTime"
                        render={(tanTime: TTanTime) => {
                          let time = "";
                          switch (tanTime) {
                            case "morning":
                              time = "өглөө";
                              break;
                            case "afternoon":
                              time = "өдөр";
                              break;
                            case "evening":
                              time = "орой";
                              break;
                            default:
                              break;
                          }
                          return time;
                        }}
                      />
                      <Table.Column
                        title="даруулга"
                        dataIndex="daruulga"
                        key="daruulga"
                        render={(daruulga: TDaruulga) => {
                          return daruulga;
                        }}
                      />
                      <Table.Column
                        title="хоолны өмнө/хойно"
                        dataIndex="beforeFood"
                        key="beforeFood"
                        render={(beforeFood: boolean) => {
                          return beforeFood ? "хойно" : "өмнө";
                        }}
                      /> */}


                      {/* <Table.Column
                        title="Тан авсан огноо"
                        dataIndex="createdAt"
                        key="createdAt"
                        render={(text: string) =>
                          dayjs(text).format("YYYY-MM-DD")
                        }
                      /> */}
                      {/* <Table.Column
                        title="Үйлдэлүүд"
                        key="actions"
                        render={(_text: any, record: IPatientTanHistory) => (
                          <Space>
                            <Button
                              type="link"
                              onClick={() => {
                                setSelectedTanHistory(record);
                                setShowPatientTanHistoryDetail(true);
                              }}
                            >
                              <EyeOutlined /> Дэлгэрэнгүй
                            </Button>
                          </Space>
                        )}
                      /> */}
                    {/* </Table> */}
                  </Panel>
                )
              )}
            </Collapse>
            {/* <Table
              columns={columns}
              dataSource={modifiedData}
              rowKey="rowId"
              pagination={false}
              locale={{
                emptyText: "Өгөгдөл байхгүй!",
              }}
              scroll={{ x: "fit-content" }}
            /> */}
            {/* <Flex
              justify="flex-end"
              align="center"
              style={{ paddingTop: "20px" }}
            >
              <Pagination
                current={currentPage}
                pageSize={pageSize}
                total={patientTanHistoriesRes?.paginate?.total || 0}
                onChange={handleChangePagination}
                // showSizeChanger
                pageSizeOptions={["10", "100"]}
              />
            </Flex> */}
            <PatientTanHistoryDetailModal
              open={showPatientTanHistoryDetail}
              setOpen={setShowPatientTanHistoryDetail}
              tan={selectedTanHistory!}
            />
            <PatientTanHistoryAddDescModal
              open={showAddTanDescModal}
              setOpen={setShowAddTanDescModal}
              tanHistory={selectedTanHistory!}
            />
          </Flex>
        )}
      </HandleQueryState>
    );
  }
  // return <div>{displayJson(patientTanHistoriesRes)}</div>;
  return <Alert message="Өгөгдөл байхгүй!" type="info" />;
}

export default PatientTanHistories;
