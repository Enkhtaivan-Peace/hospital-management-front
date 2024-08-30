"use client";
import { usePagination } from "@/common/pagination/usePaginate";
import useSearch from "@/common/search/useSearch";
import { useDiagnoses } from "@/features/diagnose/diagnose.query";
import { diagnoseEuropeService } from "@/features/diagnoseEurope/diagnoseEurope.service";
import { useQuery } from "@tanstack/react-query";
import { Select, SelectProps } from "antd";
import React, { useState } from "react";

function EuroDiagnoseSelector(props: {
  selectedDiagnoseEuroId?: number;
  setSelectedDiagnoseEuroId: any;
}) {
  const { setSelectedDiagnoseEuroId } = props;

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

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["diagnosesEurope", { page, limit, doSearch }],
    queryFn: async () => {
      const res = await diagnoseEuropeService.fetchDiagnoses({
        search: urlParams.search,
        page: 1,
        limit: 1000,
      });
      return res;
    },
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

  const handleChange = (tanId: number) => {
    setSelectedDiagnoseEuroId(tanId);
  };

  const onSearch = (value: string) => {
    console.log("search:", value);
  };

  return (
    <Select
      showSearch
      placeholder="европ онош сонгоно уу"
      optionFilterProp="label"
      onChange={handleChange}
      onSearch={onSearch}
      options={options}
      style={{ width: "100%" }}
    />
  );
}

export default EuroDiagnoseSelector;
