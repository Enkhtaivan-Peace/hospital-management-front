import { useQuery } from "@tanstack/react-query";
import React from "react";
import { diagnoseService } from "./diagnose.service";
import { IDiagnoseDetailProps } from "./Diagnose.detail";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { Alert, Button, Flex, Pagination, Popconfirm, Table } from "antd";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import dayjs from "dayjs";
import { IDiagnoseDetailPatientsRes, IPatient } from "./_type";

function DiagnoseDetailPatients({ id }: { id: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchPrms = useSearchParams();
  const search = searchPrms.get("search");
  const page = Number(searchPrms.get("page")) || 1;
  const limit = Number(searchPrms.get("limit")) || 3;

  const handleEdit = (record: any) => {
    console.log("Edit record:", record);
    router.push("/admin/patient/" + record.id); // Update the path if needed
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

  const {
    data: patientsData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["diagnoseDetailPatients", { id, page, limit }],
    queryFn: async () => {
      const res = await diagnoseService.fetchDiagnosePatients({
        diagnoseId: id,
        page,
        limit,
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
        title: "Регистерийн дугаар",
        dataIndex: "registerNumber",
        key: "registerNumber",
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
      //   {
      //     title: "Өөрчлөлт оруулсан огноо",
      //     dataIndex: "updatedAt",
      //     key: "updatedAt",
      //     render: (date: string) => dayjs(date).format("YYYY-MM-DD"),
      //   },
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
