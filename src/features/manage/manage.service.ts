import { IManage } from "./_types";
import { fetchApi } from "@/common/fetch/fetchCrud";

const MANAGE_URL = "/manage";

export const manageService = {
  detail: async (id: number) => {
    const res = await fetchApi.get<IManage>({
      url: `${MANAGE_URL}/${id}`,
    });
    return res;
  },
  update: async (id: number, data: Partial<IManage>) => {
    const res = await fetchApi.put<IManage>({
      url: `${MANAGE_URL}/${id}`,
      data: data as IManage,
    });
    return res;
  },
};
