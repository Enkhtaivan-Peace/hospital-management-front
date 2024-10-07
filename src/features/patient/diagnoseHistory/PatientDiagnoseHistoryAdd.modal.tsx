"use client";
import {
  Modal,
  Select,
  SelectProps,
  Button,
  Flex,
  MenuProps,
  Dropdown,
  DatePickerProps,
  DatePicker,
} from "antd";
import React, { useEffect, useState } from "react";
import DiagnoseCreateModal, {
  IModal,
} from "../../diagnose/DiagnoseCreate.modal";
import { useParams } from "next/navigation";
import { usePagination } from "@/common/pagination/usePaginate";
import useSearch from "@/common/search/useSearch";
import HandleQueryState from "@/common/cache/HandleQueryState";
import {
  useAddPatientDiagnose,
  useAddPatientEuropeDiagnose,
  useCreatePatientDiagnoseHistory,
  useCreatePatientTanHistory,
  usePatientById,
  useUpdatePatient,
} from "../patient.query";
import dynamic from "next/dynamic";
import { useDiagnoses } from "@/features/diagnose/diagnose.query";
import DiagnoseEuropeCreateModal from "@/features/diagnoseEurope/DiagnoseEuropeCreate.modal";
import EuroDiagnoseSelector from "./EuroDiagnoseSelector";
import { IPatient } from "../_types";
import dayjs, { Dayjs } from "dayjs";
import { useCreateHospitalService } from "@/features/hospitalService/hospitalService.query";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import { useQueryClient } from "@tanstack/react-query";

function PatientDiagnoseHistoryAddModal({
  open,
  setOpen,
  patient,
}: IModal & { patient?: IPatient }) {
  const params = useParams();
  const patientId = +params.id;

  const [euroSelector, setEuroSelector] = useState(false);
  const [showCreateDiagnoseModal, setShowCreateDiagnoseModal] = useState(false);
  const [showCreateEuroDiagnoseModal, setShowCreateEuroDiagnoseModal] =
    useState(false);
  const [selectedDiagnoseId, setSelectedDiagnoseId] = useState<number | null>(
    null
  );
  const [selectedDiagnoseEuroId, setSelectedDiagnoseEuroId] = useState<
    number | undefined
  >(1);
  const [convertedText, setConvertedText] = useState("");
  const [createdAt, setCreatedAt] = useState<Dayjs | null>(null);

  const { search, page, limit, urlParams, createPageURL } = usePagination();
  const {
    handleSearch,
    searchTerm,
    doSearch,
    setDoSearch,
    searchResultText,
    setSearchResultText,
    doSearchFunc,
  } = useSearch();
  const { data, isError, error, isLoading } = useDiagnoses({
    page: 1,
    limit: 1000,
    items: { searchText: urlParams.search },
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

  const createPatientDiagnoseHistory = useCreatePatientDiagnoseHistory({});
  const createPatientDiagnose = useAddPatientDiagnose({ hideMsg: true });
  const createPatientEuropeDiagnose = useAddPatientEuropeDiagnose({
    hideMsg: true,
  });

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
    if (!selectedDiagnoseId) return;

    const patientCreatedAt = dayjs(patient?.createdAt).format("YYYY-MM-DD");
    const chosenDate = createdAtDate || todayDate;
    const theDate = patientCreatedAt === chosenDate ? chosenDate : "1800-01-01";

    // const isAccept = addedVDates.includes(theDate);
    const isTodayIncluded = visitedDates.includes(chosenDate);

    createPatientDiagnoseHistory.mutate({
      diagnoseId: selectedDiagnoseId!,
      diagnoseEuropeId: selectedDiagnoseEuroId!,
      patientId,
      desc: convertedText,
      ...(createdAt && { createdAt: createdAtDate }),
    });

    createPatientDiagnose.mutate({
      patientId,
      diagnoseId: selectedDiagnoseId!,
      ...(createdAt && { createdAt: createdAtDate }),
    });

    updatePatient.mutate({
      visitedDates: datesString,
    });

    if (selectedDiagnoseEuroId) {
      createPatientEuropeDiagnose.mutate({
        patientId,
        diagnoseEuropeId: +selectedDiagnoseEuroId!,
        ...(createdAt && { createdAt: createdAtDate }),
      });
    }
    //үйлчлүүлэгч нь өдөрт 1 удаа л үйлчилгээ авдаг
    // үйлчлүүлэгчийг бүртгэсэн өдөр онош оруулсан бол давтан үйлчилгээ авсанаар бүртгэхгүй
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

  const handleChange = (tanId: number) => {
    setSelectedDiagnoseId(tanId);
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
    setConvertedText("");
  };

  const items: MenuProps["items"] = [
    {
      key: "1",
      label: (
        <span onClick={() => setShowCreateDiagnoseModal(true)}>
          Уламжлалт онош нэмэх
        </span>
      ),
    },
    {
      key: "2",
      label: (
        <span onClick={() => setShowCreateEuroDiagnoseModal(true)}>
          Европ онош нэмэх
        </span>
      ),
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
            <span>Оношийн түүх нэмэх</span>
            <Dropdown menu={{ items }} placement="bottomRight">
              <Button size="small">шинээр онош нэмэх</Button>
            </Dropdown>
          </Flex>
        }
        open={open}
        onOk={handleOk}
        confirmLoading={false}
        onCancel={handleCancel}
        okText="Тийм"
        cancelText="Үгүй"
        width={650}
        centered
      >
        <Flex vertical gap={10}>
          <Flex style={{ marginTop: "30px" }}>
            <Select
              showSearch
              placeholder="уламжлалт онош сонгоно уу"
              optionFilterProp="label"
              onChange={handleChange}
              onSearch={onSearch}
              options={options}
              style={{ width: "100%" }}
            />
          </Flex>
          <Button
            type="text"
            size="small"
            onClick={() => setEuroSelector((prev) => !prev)}
          >
            энэ хүн рүү европ онош оруулах уу?
          </Button>
          {euroSelector && (
            <EuroDiagnoseSelector
              setSelectedDiagnoseEuroId={setSelectedDiagnoseEuroId}
            />
          )}

          <ReactQuill
            theme="snow"
            value={convertedText}
            onChange={setConvertedText}
          />
          <div>
            <DatePicker
              value={createdAt}
              onChange={onChangeDate}
              disabledDate={disableBeforeDate}
            />
          </div>
        </Flex>
        <DiagnoseCreateModal
          open={showCreateDiagnoseModal}
          setOpen={setShowCreateDiagnoseModal}
        />
        <DiagnoseEuropeCreateModal
          open={showCreateEuroDiagnoseModal}
          setOpen={setShowCreateEuroDiagnoseModal}
        />
      </Modal>
    </HandleQueryState>
  );
}

export default PatientDiagnoseHistoryAddModal;
