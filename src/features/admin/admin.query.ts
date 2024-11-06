import { useQuery, useMutation } from "@tanstack/react-query";
import { adminService } from "./admin.service";
import { message } from "antd";

export const ADMIN_CACHE = "admin_detail";

export const AdminQuery = {
  useDetail: (id: number) => {
    return useQuery({
      queryKey: [ADMIN_CACHE],
      queryFn: async () => {
        const res = await adminService.detail(id);
        return res;
      },
    });
  },

  useEdit: (id: number) => {
    return useMutation({
      mutationFn: (updatedData: any) => {
        return adminService.update(id, updatedData);
      },
      onSuccess: () => {
        message.success("шинэчлэгдлээ!");
      },
      onError: (err: any) => {
        message.error(err?.message || "засварлахад алдаа гарлаа");
      },
    });
  },
};
