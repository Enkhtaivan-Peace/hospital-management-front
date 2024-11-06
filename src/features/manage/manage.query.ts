import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { manageService } from "./manage.service";
import { message } from "antd";
import { IManage } from "./_types";

export const MANAGE_CACHE = "manage_detail";

export const ManageQuery = {
  useDetail: (id: number) => {
    return useQuery({
      queryKey: [MANAGE_CACHE],
      queryFn: async () => {
        const res = await manageService.detail(id);
        return res;
      },
    });
  },

  useEdit: (id: number) => {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: (updatedData: Partial<IManage>) => {
        return manageService.update(id, updatedData);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [MANAGE_CACHE] });
      },
      onError: (err: any) => {
        message.error(err?.message || "Эрх нээх/хаахад алдаа гарлаа");
      },
    });
  },
};
