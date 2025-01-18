import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationService } from "./notification.service";
import { message } from "antd";
import { INotification } from "./_types";
import { IUrlParams } from "@/common/pagination/usePaginate";

export const NOTIFICATION_CACHE = "notifications";

export const NotificationQuery = {
  useList: (props: {
    urlParams?: IUrlParams;
    page: number;
    limit: number;
    items: any;
  }) => {
    const { items, page, limit } = props;

    return useQuery({
      queryKey: [NOTIFICATION_CACHE, { items, page, limit }],
      queryFn: async () => {
        const res = await notificationService.list({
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
        const res = await notificationService.detail(id);
        return res;
      },
    });
  },

  useEdit: () => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: (updatedData: Partial<INotification>) => {
        // edit хийдэг дээр id-г энд дамжуулвал зөв юм бна
        const { id } = updatedData;
        return notificationService.update(id!, updatedData);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [NOTIFICATION_CACHE] });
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
        return notificationService.insert(data);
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
