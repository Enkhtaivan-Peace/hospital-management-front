"use client";
import {
  Modal,
  Form,
  Input,
  Select,
  SelectProps,
  Button,
  Flex,
  DatePickerProps,
  DatePicker,
  Card,
  Space,
  Typography,
  Tabs,
} from "antd";
import React, { useEffect, useState } from "react";
import { IModal } from "../../../diagnose/DiagnoseCreate.modal";
import { useParams } from "next/navigation";
import { useTans } from "@/features/tan/tan.query";
import { usePagination } from "@/common/pagination/usePaginate";
import useSearch from "@/common/search/useSearch";
import HandleQueryState from "@/common/cache/HandleQueryState";
import {
  useCreatePatientTanHistory,
  useUpdatePatient,
} from "../../patient.query";
import dynamic from "next/dynamic";
import TanCreateModal from "@/features/tan/TanCreate.modal";
import { IPatient } from "../../_types";
import { Dayjs } from "dayjs";
import dayjs from "@/common/date/dayjs";
import { useCreateHospitalService } from "@/features/hospitalService/hospitalService.query";
import { displayJson } from "@/common/utils";
import FirstHalfForm from "./FirstHalf.form";
import { usePatientCtx } from "../../patient.context";
import SecondHalfForm from "./SecondHalf.form";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

export function isEmpty(data:any) {
  // Check if the object has no keys or its arrays are all empty
  return (
      !data || // Check if data is null or undefined
      Object.keys(data).length === 0 || // Check if the object has no keys
      Object.values(data).every(
          (list) => Array.isArray(list) && list.length === 0 // Check if all lists are empty arrays
      )
  );
};

function PatientTanHistoryAddModal({
  open,
  setOpen,
  patient,
}: IModal & { patient?: IPatient }) {
  const params = useParams();
  const patientId = +params.id;
  const [showCreateTanModal, setShowCreateTanModal] = useState(false);
  const [selectedTanIds, setSelectedTanIds] = useState<number[]>([]);
  const [convertedText, setConvertedText] = useState("");
  // const [createdAt, setCreatedAt] = useState<Dayjs | null>(null);

  const { createdAt, setCreatedAt } = usePatientCtx();
  const { urlParams } = usePagination();
  const { data, isError, error, isLoading } = useTans({
    page: 1,
    limit: 1000,
    items: { searchText: urlParams.search },
    doSearch: false,
  });

  const createTanHistory = useCreatePatientTanHistory({});
  const updatePatient = useUpdatePatient({
    id: patientId,
    hideMsg: true,
    isReFetch: true,
  });
  const createHospitalService = useCreateHospitalService();

  const createdAtDate = createdAt?.format("YYYY-MM-DD");
  const visitedDates = patient?.visitedDates
    ? patient?.visitedDates?.split(",")
    : [];
  const date = new Date();
  const dayJsDate = dayjs(date);
  const todayDate = dayJsDate.format("YYYY-MM-DD");
  const addedVDates = Array.from(
    new Set([...visitedDates, createdAtDate || todayDate])
  );
  const datesString = addedVDates.join(",");

  const [activeTabKey, setActiveTabKey] = useState<string>("1")

  const handleOk = () => {
    if (selectedTanIds.length === 0) return;
    // Send multiple tan IDs to the mutation
    // selectedTanIds.forEach((tanId) => {
    //   createTanHistory.mutate({
    //     tanId,
    //     patientId,
    //     desc: convertedText,
    //     ...(createdAt && { createdAt: createdAtDate }),
    //   });
    // });
    updatePatient.mutate({
      visitedDates: datesString,
    });

    const patientCreatedAt = dayjs(patient?.createdAt).format("YYYY-MM-DD");
    const chosenDate = createdAtDate || todayDate;
    const isTodayIncluded = visitedDates.includes(chosenDate);

    //үйлчлүүлэгч нь өдөрт 1 удаа л үйлчилгээ авдаг
    // үйлчлүүлэгчийг бүртгэсэн өдөр тангийн түүх оруулсан бол давтан үйлчилгээ авсанаар бүртгэхгүй
    if (patientCreatedAt !== chosenDate) {
      if (!isTodayIncluded) {
        createHospitalService.mutate({
          patientId,
          type: "reTime",
          ...(createdAt && { createdAt: createdAtDate }),
        });
      }
    }
    clearStates();
    setOpen(false);
  };

  const handleCancel = () => {
    clearStates();
    setOpen(false);
  };

  const clearStates = () => {
    setCreatedAt(null);
    setSelectedTanIds([]);
    setConvertedText("");
  };

  const onChangeTab = (key: string) => {
    setActiveTabKey(key);// Таб солигдсон үед төлөв шинэчлэх
  };

  const onChangeDate: DatePickerProps["onChange"] = (date) => {
    if (date) {
      setCreatedAt(date);
    } else {
      setCreatedAt(null);
    }
  };

  const tabItems = [
    {
      label: "1-р 15 хоногт",
      key: "1",
      children: <FirstHalfForm datesString={datesString} patient={patient!} setActiveTabKey={setActiveTabKey} />,
    },
    {
      label: "2-р 15 хоногт",
      key: "2",
      children: <SecondHalfForm datesString={datesString} patient={patient!} setOpen={setOpen} />,
    },
  ];

  const disableBeforeDate = (current: any) => {
    const patientCreatedAt = dayjs(patient?.createdAt);
    const disableDate = patientCreatedAt.format("YYYY-MM-DD");
    return current && current < dayjs(disableDate);
  };

  return (
    <HandleQueryState
      data={data?.data}
      isLoading={isLoading}
      isError={isError}
      error={error}
    >
      <Modal
        title={
          <Flex gap={40}>
            <span>Тангийн түүхүүд нэмэх</span>
            <Button
              type="default"
              size="small"
              onClick={() => setShowCreateTanModal(true)}
            >
              Шинээр Тан нэмэх
            </Button>
          </Flex>
        }
        open={open}
        onOk={handleOk}
        confirmLoading={false}
        onCancel={handleCancel}
        okText="Тийм"
        cancelText="Үгүй"
        centered
        width={"100%"}
        footer={null}
      >
        <Tabs activeKey={activeTabKey} onChange={onChangeTab} type="card" items={tabItems} />
        <DatePicker
          value={createdAt}
          onChange={onChangeDate}
          disabledDate={disableBeforeDate}
        />
        <TanCreateModal
          open={showCreateTanModal}
          setOpen={setShowCreateTanModal}
        />
      </Modal>
    </HandleQueryState>
  );
}

export default PatientTanHistoryAddModal;
