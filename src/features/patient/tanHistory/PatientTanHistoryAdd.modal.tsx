"use client";
import { Modal, Form, Input, Select, SelectProps, Button, Flex } from "antd";
import React, { useEffect, useState } from "react";
import { IModal } from "../../diagnose/DiagnoseCreate.modal";
import { useParams } from "next/navigation";
import { useTans } from "@/features/tan/tan.query";
import { usePagination } from "@/common/pagination/usePaginate";
import useSearch from "@/common/search/useSearch";
import HandleQueryState from "@/common/cache/HandleQueryState";
import { useCreatePatientTanHistory } from "../patient.query";
import dynamic from "next/dynamic";
import TanCreateModal from "@/features/tan/TanCreate.modal";
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

function PatientTanHistoryAddModal({ open, setOpen }: IModal) {
  const params = useParams();
  const patientId = +params.id;
  const [showCreateTanModal, setShowCreateTanModal] = useState(false);
  const [selectedTanId, setSelectedTanId] = useState<number>(0);
  const [convertedText, setConvertedText] = useState("");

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

  const handleOk = () => {
    setOpen(false);
    // createTanHistory.mutate({
    //   tanId: selectedTanId,
    //   patientId,
    //   desc: convertedText,
    // });
  };

  const handleCancel = () => {
    setOpen(false);
  };

  const handleChange = (tanId: number) => {
    setSelectedTanId(tanId);
  };

  const onSearch = (value: string) => {
    console.log("search:", value);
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
            <span>Тангийн түүх нэмэх</span>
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
        <Select
          showSearch
          placeholder="Тан сонгоно уу"
          optionFilterProp="label"
          onChange={handleChange}
          onSearch={onSearch}
          options={options}
          style={{ width: "100%" }}
        />
        <div style={{ marginTop: "20px" }}>
          <ReactQuill
            theme="snow"
            value={convertedText}
            onChange={setConvertedText}
          />
        </div>
        <TanCreateModal
          open={showCreateTanModal}
          setOpen={setShowCreateTanModal}
        />
      </Modal>
    </HandleQueryState>
  );
}

export default PatientTanHistoryAddModal;
