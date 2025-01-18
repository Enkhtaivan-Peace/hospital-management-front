import { generateQuery } from "@/common/fetch/queryGenerator";
import { IAdmin } from "./_types";
import { fetchApi } from "@/common/fetch/fetchCrud";
import { IFilter } from "../diagnoseEurope/diagnoseEurope.service";

const ADMIN_URL = "/admins";

export const adminService = {
  getList: async (payload: TListReq & { filter?: IFilter }) => {
    const queryParams = generateQuery(payload);
    const res = await fetchApi.get<IAdmin[]>({
      url: ADMIN_URL + queryParams,
    });
    if ("paginate" in res) return res;
    else
      return {
        success: false,
        message: "Failed to fetch admins.",
      };
  },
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
  insert: async (data: IAdmin) => {
    const res = await fetchApi.post<IAdmin>({
      url: `${ADMIN_URL}`,
      data,
    });
    return res;
  },
  delete: async (id: number) => {
    const res = await fetchApi.delete<IAdmin>({
      url: `${ADMIN_URL}/${id}`,
    });
    return res;
  },
};
