import { Flex, Button } from "antd";
import React, { useState, Dispatch, SetStateAction } from "react";
import useSearch from "./useSearch";

function SearchResultText({
  text,
  setDoSearch,
  setSearchResultText,
  resetCallback,
}: {
  text: string;
  setDoSearch: Dispatch<SetStateAction<boolean>>;
  setSearchResultText: Dispatch<SetStateAction<string | null>>;
  resetCallback?: () => void;
}) {
  const [searchResetLoading, setSearchResetLoading] = useState<boolean>(false);
  const { deleteParam } = useSearch();

  const handleResetSearch = async () => {
    resetCallback && resetCallback();
    setSearchResetLoading(true);
    await deleteParam("search");
    setTimeout(() => {
      setDoSearch((prev) => !prev);
    }, 500);
    setTimeout(() => {
      setSearchResetLoading(false);
    }, 600);
    setTimeout(() => {
      setSearchResultText(null);
    }, 700);
  };

  return (
    <Flex gap={10} align="center">
      <p>"{text.toUpperCase()}" хайлтад тохирох илэрцүүд:</p>
      <Button
        type="dashed"
        size="small"
        danger
        onClick={handleResetSearch}
        loading={searchResetLoading}
      >
        хайлтыг болиулах
      </Button>
    </Flex>
  );
}

export default SearchResultText;
