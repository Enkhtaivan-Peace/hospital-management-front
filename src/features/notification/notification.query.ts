import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { NotificationService } from "./notification.service";
import { message } from "antd";
import { INotification } from "./_types";
import { IUrlParams } from "@/common/pagination/usePaginate";

export const NOTIFICATION_CACHE = "notification_detail";
export const NOTIFICATION_LIST_CACHE = "notifications";

export const NotificationQuery = {
  useList: (props: {
    urlParams?: IUrlParams;
    page?: number;
    limit?: number;
    items?: any;
  }) => {
    const { items, page, limit } = props;

    return useQuery({
      queryKey: [NOTIFICATION_LIST_CACHE, { items, page, limit }],
      queryFn: async () => {
        const res = await NotificationService.getList({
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
      queryKey: [NOTIFICATION_CACHE],
      queryFn: async () => {
        const res = await NotificationService.detail(id);
        return res;
      },
    });
  },

  useEdit: ({ isShowMsg = true }: { isShowMsg?: boolean } = {}) => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: (updatedData: Partial<INotification>) => {
        // edit хийдэг дээр id-г энд дамжуулвал зөв юм бна
        const { id } = updatedData;
        return NotificationService.update(id!, updatedData);
      },
      onSuccess: () => {
        // queryClient.invalidateQueries({ queryKey: [NOTIFICATION_CACHE] });
        isShowMsg && message.success("Нотификация шинэчлэгдлээ");
      },
      onError: (err: any) => {
        message.error(err?.message || "Нотификация засварлахад алдаа гарлаа");
      },
    });
  },

  useInsert: () => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: (data: INotification) => {
        return NotificationService.insert(data);
      },
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: [NOTIFICATION_CACHE] });
      },
      onError: (err: any) => {
        message.error(err?.message || "Нотификация бүртгэхэд алдаа гарлаа");
      },
    });
  },
};
