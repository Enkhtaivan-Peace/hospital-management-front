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
} from "antd";
import React, { useEffect, useState } from "react";
import { IModal } from "../../diagnose/DiagnoseCreate.modal";
import { useParams } from "next/navigation";
import { useTans } from "@/features/tan/tan.query";
import { usePagination } from "@/common/pagination/usePaginate";
import useSearch from "@/common/search/useSearch";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { useCreatePatientTanHistory, useUpdatePatient } from "../patient.query";
import dynamic from "next/dynamic";
import TanCreateModal from "@/features/tan/TanCreate.modal";
import { IPatient } from "../_types";
import dayjs, { Dayjs } from "dayjs";
import { useCreateHospitalService } from "@/features/hospitalService/hospitalService.query";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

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
  const [createdAt, setCreatedAt] = useState<Dayjs | null>(null);

  const { urlParams } = usePagination();
  const { data, isError, error, isLoading } = useTans({
    page: 1,
    limit: 1000,
    items: { searchText: urlParams.search },
    doSearch: false,
  });

  const options: SelectProps["options"] = [];

  if (data?.data) {
    for (const tan of data?.data!) {
      options.push({
        label: tan.name,
        value: tan.id,
      });
    }
  }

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

  const handleOk = () => {
    if (selectedTanIds.length === 0) return;
    // Send multiple tan IDs to the mutation
    selectedTanIds.forEach((tanId) => {
      createTanHistory.mutate({
        tanId,
        patientId,
        desc: convertedText,
        ...(createdAt && { createdAt }),
      });
    });
    updatePatient.mutate({
      visitedDates: datesString,
    });
    const isTodayIncluded = visitedDates.includes(createdAtDate || todayDate);
    //үйлчлүүлэгч нь өдөрт 1 удаа л үйлчилгээ авдаг
    if (!isTodayIncluded) {
      createHospitalService.mutate({
        patientId,
        type: "reTime",
        ...(createdAt && { createdAt }),
      });
    }
    clearStates();
    setOpen(false);
  };

  const handleCancel = () => {
    clearStates();
    setOpen(false);
  };

  const handleChange = (tanIds: number[]) => {
    setSelectedTanIds(tanIds);
  };

  const onSearch = (value: string) => {
    console.log("search:", value);
  };
  const onChangeDate: DatePickerProps["onChange"] = (date, dateString) => {
    // const formattedDate = date ? dayjs(date).format("YYYY-MM-DD") : "";
    setCreatedAt(date);
  };

  const clearStates = () => {
    setCreatedAt(null);
    setSelectedTanIds([]);
    setConvertedText("");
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
      >
        <Flex vertical gap={10}>
          <Select
            mode="multiple" // Enable multiple selection
            showSearch
            placeholder="Тан сонгоно уу"
            optionFilterProp="label"
            onChange={handleChange}
            onSearch={onSearch}
            options={options}
            style={{ width: "100%" }}
          />
          <div>
            <DatePicker value={createdAt} onChange={onChangeDate} />
          </div>
        </Flex>
        {/* <div style={{ marginTop: "20px" }}>
          <ReactQuill
            theme="snow"
            value={convertedText}
            onChange={setConvertedText}
          />
        </div> */}
        <TanCreateModal
          open={showCreateTanModal}
          setOpen={setShowCreateTanModal}
        />
      </Modal>
    </HandleQueryState>
  );
}

export default PatientTanHistoryAddModal;
