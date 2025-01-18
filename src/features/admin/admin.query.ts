import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminService } from "./admin.service";
import { message } from "antd";
import { IUrlParams } from "@/common/pagination/usePaginate";
import { IAdmin } from "./_types";

export const ADMIN_CACHE = "admin_detail";
export const ADMIN_LIST_CACHE = "admin_list";

export const AdminQuery = {
  useList: (props: {
    urlParams?: IUrlParams;
    page?: number;
    limit?: number;
    items?: any;
  }) => {
    const { items, page, limit } = props;
    return useQuery({
      queryKey: [ADMIN_LIST_CACHE, { items, page, limit }],
      queryFn: async () => {
        const res = await adminService.getList({
          page,
          limit,
          search: items.searchText,
          fieldName: items.searchedColumn,
          sort: items.sort,
        });
        return res;
      },
    });
  },
  useDetail: (id: number) => {
    return useQuery({
      queryKey: [ADMIN_CACHE],
      queryFn: async () => {
        const res = await adminService.detail(id);
        return res;
      },
    });
  },

  useEdit: ({ isShowMsg = true }: { isShowMsg?: boolean } = {}) => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: (updatedData: Partial<IAdmin>) => {
        // edit хийдэг дээр id-г энд дамжуулвал зөв юм бна
        const { id } = updatedData;
        return adminService.update(id!, updatedData);
      },
      onSuccess: () => {
        isShowMsg && message.success("шинэчлэгдлээ!");
      },
      onError: (err: any) => {
        message.error(err?.message || "засварлахад алдаа гарлаа");
      },
    });
  },
  useInsert: () => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: (data: IAdmin) => {
        return adminService.insert(data);
      },
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: [ADMIN_LIST_CACHE] });
      },
      onError: (err: any) => {
        message.error(err?.message || "Нотификация бүртгэхэд алдаа гарлаа");
      },
    });
  },
};
