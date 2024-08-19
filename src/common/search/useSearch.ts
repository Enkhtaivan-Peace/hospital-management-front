"use  client";
import { debounce } from "@/common/delay/timer";
import { useSearchParams, usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState } from "react";

function useSearch() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const params = new URLSearchParams(searchParams);
  const searchTerm = params.get("search");

  const [doSearch, setDoSearch] = useState<boolean>(false);
  const [searchResultText, setSearchResultText] = useState<string | null>(null);

  const handleSearch = debounce((term: string) => {
    params.set("page", "1");
    if (term) {
      term === "" ? params.delete("search") : params.set("search", term);
    } else {
      params.delete("search");
    }
    replace(`${pathname}?${params.toString()}`);
  }, 300);

  const deleteParam = async (paramName: string) => {
    params.delete(paramName);
    replace(`${pathname}?${params.toString()}`);
  };

  const doSearchFunc = () => {
    setDoSearch((prev) => !prev);
    setSearchResultText(searchTerm ?? "");
  };

  return {
    handleSearch,
    searchTerm,
    deleteParam,
    doSearch,
    setDoSearch,
    searchResultText,
    setSearchResultText,
    doSearchFunc,
  };
}

export default useSearch;
