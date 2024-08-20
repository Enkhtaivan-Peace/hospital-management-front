import { Button, Input, InputRef, Space, TableColumnType } from "antd";
import React, { useRef, useState } from "react";
import { FilterDropdownProps } from "antd/es/table/interface";
import { DataIndex, TData } from "@/features/diagnose/Diagnose.detail.patients";
import Highlighter from "react-highlight-words";
import { SearchOutlined } from "@ant-design/icons";
import { usePagination } from "../pagination/usePaginate";

function useTable({ callback }: { callback: (val: string) => void }) {
  const [searchText, setSearchText] = useState("");
  const [searchedColumn, setSearchedColumn] = useState<DataIndex | string>("");
  const searchInput = useRef<InputRef>(null);
  const { setUrl } = usePagination();
  const handleSearch = ({
    selectedKeys,
    confirm,
    dataIndex,
  }: {
    selectedKeys: string[];
    confirm: FilterDropdownProps["confirm"];
    dataIndex: DataIndex;
  }) => {
    setUrl({
      paramName: "page",
      val: 1 + "",
    });
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
    callback && callback(selectedKeys[0]);
  };

  const handleReset = (clearFilters: () => void) => {
    clearFilters();
    setSearchText("");
  };

  const getColumnSearchProps = (
    dataIndex: DataIndex
  ): TableColumnType<TData> => ({
    filterDropdown: ({
      setSelectedKeys,
      selectedKeys,
      confirm,
      clearFilters,
      close,
    }) => (
      <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
        <Input
          ref={searchInput}
          placeholder={`${String(dataIndex)} шүүх`}
          value={selectedKeys[0]}
          onChange={(e) =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={() =>
            handleSearch({
              selectedKeys: selectedKeys as string[],
              confirm,
              dataIndex,
            })
          }
          style={{ marginBottom: 8, display: "block" }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() =>
              handleSearch({
                selectedKeys: selectedKeys as string[],
                confirm,
                dataIndex,
              })
            }
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90 }}
          >
            шүүлт хий
          </Button>
          <Button
            onClick={() => clearFilters && handleReset(clearFilters)}
            size="small"
            style={{ width: 90 }}
          >
            цэвэрлэх
          </Button>
          {/* <Button
            type="link"
            size="small"
            onClick={() => {
              close();
            }}
          >
            хаах
          </Button> */}
        </Space>
      </div>
    ),
    filterIcon: (filtered: boolean) => (
      <SearchOutlined style={{ color: filtered ? "#1677ff" : undefined }} />
    ),
    // onFilter: (value, record: any) => {
    //   return record[dataIndex]
    //     .toString()
    //     .toLowerCase()
    //     .includes((value as string).toLowerCase());
    // },
    onFilterDropdownOpenChange: (visible) => {
      if (visible) {
        setTimeout(() => searchInput.current?.select(), 100);
      }
    },
    render: (text) =>
      searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{ backgroundColor: "#ffc069", padding: 0 }}
          searchWords={[searchText]}
          autoEscape
          textToHighlight={text ? text.toString() : ""}
        />
      ) : (
        text
      ),
  });

  return {
    searchText,
    searchedColumn,
    searchInput,
    handleSearch,
    handleReset,
    setSearchText,
    setSearchedColumn,
    getColumnSearchProps,
  };
}

export default useTable;
