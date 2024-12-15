import React, { useEffect } from "react";
import { Button, Modal, Spin, Alert, Card, Table, Tabs } from "antd";
import dayjs from "dayjs";
import { IModal } from "../../diagnose/DiagnoseCreate.modal";
import {
  IPatientDiagnoseHistory,
  IPatientTanHistory,
  IPatientTanHistoryGrouped,
  TDaruulga,
  TTanTime,
} from "../_types";
import { useQueryClient } from "@tanstack/react-query";
import { PATIENT_TAN_HISTORIES_CACHE } from "../patient.query";
import PTanHistoryTabPane from "../tanHistory/PTanHistoryTabPane";

function PatientDiagnoseHistoryDetailModal({
  open,
  setOpen,
  diagnoseHistory,
}: IModal & {
  id?: number | null;
  diagnoseHistory: IPatientDiagnoseHistory | undefined;
}) {
  const handleClose = () => {
    setOpen(false);
  };

  const queryClient = useQueryClient();
  const cachedPatientTanHistories: TRes<IPatientTanHistoryGrouped> | undefined =
    queryClient.getQueryData([PATIENT_TAN_HISTORIES_CACHE]);

  // const columns = [
  //   {
  //     title: "Талбар",
  //     dataIndex: "label",
  //     key: "label",
  //     width: "28%",
  //   },
  //   {
  //     title: "Мэдээлэл",
  //     dataIndex: "value",
  //     key: "value",
  //     render: (text: string) => (
  //       <div dangerouslySetInnerHTML={{ __html: text }} />
  //     ),
  //   },
  // ];

  useEffect(() => {
    function renderObj() {
      const formattedDate = dayjs(diagnoseHistory?.createdAt).format(
        "YYYY-MM-DD"
      );
      const thisDayTanHistories =
        cachedPatientTanHistories?.data?.[`${formattedDate}`];
      console.log("thisDayTanHistories", thisDayTanHistories);
    }
    renderObj();
  }, [cachedPatientTanHistories]);
  const columns = [
    {
      title: "Талбар",
      dataIndex: "label",
      key: "label",
      width: "28%",
    },
    {
      title: "Мэдээлэл",
      dataIndex: "value",
      key: "value",
      render: (text: string, record: any) => {
        if (record.key === "4") {
          const formattedDate = dayjs(diagnoseHistory?.createdAt).format(
            "YYYY-MM-DD"
          );
          const thisDayTanHistories =
            cachedPatientTanHistories?.data?.[`${formattedDate}`];
            
          return (
            <div>
              <Tabs type="card" items={[
                          {
                            label: "1-р 15 хоногт",
                            key: "1",
                            children: (
                              <PTanHistoryTabPane
                                records={thisDayTanHistories?.filter((record) => record.rangeType === "1")}
                              />
                            ),
                          },
                          {
                            label: "2-р 15 хоногт",
                            key: "2",
                            children: (
                              <PTanHistoryTabPane
                                records={thisDayTanHistories?.filter((record) => record.rangeType === "2")}
                              />
                            ),
                          },
                        ]}            
                    />
              {/* <Table
                dataSource={thisDayTanHistories}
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
                  title="15 хоног"
                  dataIndex="rangeType"
                  key="rangeType"
                  render={(rangeType: string) => {
                    return rangeType === "1" ? "1-р 15 хоног" : "2-р 15 хоног";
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
                  width={120}
                  render={(beforeFood: boolean) => {
                    return beforeFood ? "хойно" : "өмнө";
                  }}
                />
              </Table> */}
            </div>
          );
        }
        return <div dangerouslySetInnerHTML={{ __html: text }} />;
      },
    },
  ];

  const dataSource = [
    {
      key: "1",
      label: "уламжлалт онош",
      value: diagnoseHistory?.diagnose?.name || "Мэдээлэл байхгүй",
    },
    {
      key: "2",
      label: "европ онош",
      value: diagnoseHistory?.diagnoseEurope.name || "",
    },
    {
      key: "3",
      label: "Тайлбар",
      value: diagnoseHistory?.desc || "",
    },
    {
      key: "4",
      label: "Авсан тангууд",
      // value: cachedPatientTanHistories?.data,
    },
    {
      key: "5",
      label: "Үүсгэсэн огноо",
      value: dayjs(diagnoseHistory?.createdAt).format("YYYY-MM-DD"),
    },
    {
      key: "6",
      label: "Өөрчлөлт хийсэн огноо",
      value: dayjs(diagnoseHistory?.updatedAt).format("YYYY-MM-DD"),
    },
  ];

  return (
    <Modal
      title="Үйлчлүүлэгчийн оношийн дэлгэрэнгүй"
      open={open}
      onCancel={handleClose}
      footer={[
        <Button key="back" onClick={handleClose}>
          Хаах
        </Button>,
      ]}
      width={1180}
    >
      <Card>
        <Table
          columns={columns}
          dataSource={dataSource}
          pagination={false}
          showHeader={false}
          bordered
          locale={{
            emptyText: "Өгөгдөл байхгүй!",
          }}
          scroll={{ x: "fit-content" }}
        />
      </Card>
    </Modal>
  );
}

export default PatientDiagnoseHistoryDetailModal;
