import { generateQuery } from "@/common/fetch/queryGenerator";
import { INotification } from "./_types";
import { fetchApi } from "@/common/fetch/fetchCrud";
import { IFilter } from "../diagnoseEurope/diagnoseEurope.service";

const NOTIFICATION_URL = "/notifications";

export const NotificationService = {
  getList: async (payload: TListReq & { filter?: IFilter }) => {
    const queryParams = generateQuery(payload);
    const res = await fetchApi.get<INotification[]>({
      url: NOTIFICATION_URL + queryParams,
    });
    if ("paginate" in res) return res;
    else
      return {
        success: false,
        message: "Failed to fetch notifications.",
      };
  },
  detail: async (id: number) => {
    const res = await fetchApi.get<INotification>({
      url: `${NOTIFICATION_URL}/${id}`,
    });
    return res;
  },
  update: async (id: number, data: Partial<INotification>) => {
    const res = await fetchApi.put<INotification>({
      url: `${NOTIFICATION_URL}/${id}`,
      data: data as INotification,
    });
    return res;
  },
  insert: async (data: INotification) => {
    const res = await fetchApi.post<INotification>({
      url: `${NOTIFICATION_URL}`,
      data,
    });
    return res;
  },
  delete: async (id: number) => {
    const res = await fetchApi.delete<INotification>({
      url: `${NOTIFICATION_URL}/${id}`,
    });
    return res;
  },
};
