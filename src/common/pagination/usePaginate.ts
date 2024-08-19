"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export interface IUrlParams {
  search?: string;
  page: string;
  limit: string;
  sort?: "desc" | "asc";
}
// for antD pagination
export function usePagination() {
  const router = useRouter();
  const pathname = usePathname();
  const searchPrms = useSearchParams();
  const search = searchPrms.get("search") || "";
  const page = Number(searchPrms.get("page")) || 1;
  const limit = Number(searchPrms.get("limit")) || 3;
  const sort = searchPrms.get("sort") || "desc";

  const urlParams = {
    search,
    page,
    limit,
    sort,
  };
  const createPageURL = (newPage: number, newSize: number) => {
    const params = new URLSearchParams(searchPrms);
    params.set("page", newPage.toString());
    params.set("limit", newSize.toString());
    const url = `${pathname}?${params.toString()}`;
    router.push(url);
  };

  return {
    search,
    page,
    limit,
    urlParams,
    createPageURL,
  };
}

//for custom pagination
function usePaginate(props: TPaginate) {
  const { pageCount, start, end, limit, nextPage, prevPage } = props;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const pageNumbers: Array<number> = [];
  // const pageNumbers = Array(pageCount).fill(intialPage)
  for (let i = 0; i < pageCount; i++) {
    pageNumbers.push(i);
  }

  function createPageURL(pageNumber: number | string) {
    // debugger;
    if (currentPage === pageNumber) return;
    const params = new URLSearchParams(searchParams);
    params.set("page", pageNumber.toString());
    const url = `${pathname}?${params.toString()}`;
    router.push(url);
  }

  function handleNext() {
    if (nextPage === 0) return;
    createPageURL(nextPage);
  }

  function handlePrev() {
    if (prevPage === pageCount) return;
    createPageURL(prevPage);
  }

  return {
    router,
    pathname,
    searchParams,
    currentPage,
    pageNumbers,
    handleNext,
    handlePrev,
    createPageURL,
  };
}

export default usePaginate;
