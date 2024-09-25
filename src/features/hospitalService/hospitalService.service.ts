// examination.service.ts
import { IHSERVICES, TSERVICE_TYPE } from "./_types"; // Adjust the path as necessary
import { fetchApi } from "@/common/fetch/fetchCrud";
import { generateQuery } from "@/common/fetch/queryGenerator";
import { IFilter } from "../diagnoseEurope/diagnoseEurope.service";

const H_SERVICES_URL = "/services";

export const hService_Service = {
  fetch_H_Services: async (payload: TListReq & { filter?: IFilter }) => {
    const queryParams = generateQuery(payload);
    const res = await fetchApi.get<IHSERVICES[]>({
      url: H_SERVICES_URL + queryParams,
    });
    if ("paginate" in res) return res;
    else
      return {
        success: false,
        message: "Failed to fetch examinations.",
      };
  },

  fetch_H_ServicesById: async (id: number) => {
    const res = await fetchApi.get<IHSERVICES>({
      url: `${H_SERVICES_URL}/${id}`,
    });
    return res;
  },

  create_H_Service: async (data: IHSERVICES) => {
    const res = await fetchApi.post<IHSERVICES>({
      url: H_SERVICES_URL,
      data,
    });
    console.log("createExamination", res);
    return res;
  },

  update_H_Service: async (id: number, data: Partial<IHSERVICES>) => {
    const res = await fetchApi.put<IHSERVICES>({
      url: `${H_SERVICES_URL}/${id}`,
      data: data as IHSERVICES,
    });
    return res;
  },

  delete_H_Service: async (id: number) => {
    const res = await fetchApi.delete<null>({
      url: `${H_SERVICES_URL}/${id}`,
    });
    return res;
  },

  get_H_Services_MonthByDay: async (payload: {
    date: string;
    type?: TSERVICE_TYPE;
  }) => {
    const { date, type } = payload;
    const res = await fetchApi.get<any>({
      url: H_SERVICES_URL + `/byMonthByDay?date=${date}&type=${type ?? ""}`,
    });
    return res;
  },

  getH_Services_MonthByAge: async (payload: {
    min: string;
    max: string;
    type: TSERVICE_TYPE;
  }) => {
    const { min, max, type } = payload;
    const res = await fetchApi.get<any>({
      url:
        H_SERVICES_URL +
        `/byMonth/categorizedByAge?min=${min}&max=${max}&type=${type}`,
    });
    return res;
  },
  getServicesMonthByMonth: async (payload: {
    min: string;
    max: string;
    type: TSERVICE_TYPE;
  }) => {
    const { min, max, type } = payload;
    const res = await fetchApi.get<any>({
      url: H_SERVICES_URL + `/byMonth?min=${min}&max=${max}&type=${type}`,
    });
    return res;
  },
};
