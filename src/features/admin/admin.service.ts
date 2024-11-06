import { IAdmin } from "./_types";
import { fetchApi } from "@/common/fetch/fetchCrud";

const ADMIN_URL = "/admins";

export const adminService = {
  detail: async (id: number) => {
    const res = await fetchApi.get<IAdmin>({
      url: `${ADMIN_URL}/${id}`,
    });
    return res;
  },
  update: async (id: number, data: Partial<IAdmin>) => {
    const res = await fetchApi.put<IAdmin>({
      url: `${ADMIN_URL}/${id}`,
      data: data as IAdmin,
    });
    return res;
  },
};
