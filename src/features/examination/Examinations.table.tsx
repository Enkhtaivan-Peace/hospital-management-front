"use client";
import React from "react";
import {
  Table,
  Button,
  Space,
  Pagination,
  Alert,
  TableColumnsType,
  Popconfirm,
} from "antd";
import { useExaminations } from "./examination.query"; // Import your examination query hook
import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import { IExamination } from "./_types"; // Adjust the import path as necessary
import { usePagination } from "@/common/pagination/usePaginate";
import HandleQueryState from "@/common/cache/HandleQueryState";
import useTable from "@/common/table/useTable";

const ExaminationsTable = () => {
  const router = useRouter();
  const { page, limit, urlParams, createPageURL } = usePagination();

  const {
    data: examinationsRes,
    isLoading,
    isError,
    error,
  } = useExaminations({
    page,
    limit,
    items: {},
  });

  if (examinationsRes?.data) {
    const modifiedData = examinationsRes.data.map((item, index) => ({
      ...item,
      rowId: index + 1 + (Number(urlParams.page) - 1) * Number(urlParams.limit),
    }));

    const columns: TableColumnsType<IExamination> = [
      {
        title: "№",
        dataIndex: "rowId",
        key: "rowId",
        width: 50,
      },
      {
        title: "Шинжилгээ нэр",
        dataIndex: "name",
        key: "name",
        width: 200,
      },
      {
        title: "Шинжилгээ өгсөн огноо",
        dataIndex: "givenDate",
        key: "givenDate",
        width: 200,
        render: (text: string) => dayjs(text).format("YYYY-MM-DD"),
      },
      {
        title: "Тайлбар",
        dataIndex: "desc",
        key: "desc",
        width: 270,
        render: (text: string) => {
          const theTxt =
            text?.length > 20 ? `${text?.substring(0, 30)}...` : text;
          return <div dangerouslySetInnerHTML={{ __html: theTxt }} />;
        },
      },
      {
        title: "Үйлдэл",
        key: "actions",
        render: (_: any, record: IExamination) => (
          <Space>
            <Button
              type="link"
              onClick={() => router.push("/admin/examinations/" + record.id)}
            >
              дэлгэрэнгүй
            </Button>
            <Popconfirm
              title="Энэ үзлэгийг устгахдаа итгэлтэй байна уу?"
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
        data={examinationsRes?.data}
        msg={examinationsRes?.message}
        isLoading={isLoading}
        isError={isError}
        error={error}
      >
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
        <div
          style={{
            paddingTop: "20px",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <Pagination
            current={page}
            pageSize={limit}
            total={examinationsRes?.paginate?.total || 0}
            onChange={createPageURL}
            showSizeChanger
            pageSizeOptions={["1", "2", "3", "5", "10"]}
          />
        </div>
      </HandleQueryState>
    );
  }

  return <Alert message="Өгөгдөл байхгүй!" type="info" />;
};

export default ExaminationsTable;
