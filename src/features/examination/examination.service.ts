// examination.service.ts
import { IExamination } from "./_types"; // Adjust the path as necessary
import { fetchApi } from "@/common/fetch/fetchCrud";
import { generateQuery } from "@/common/fetch/queryGenerator";
import { IFilter } from "../diagnoseEurope/diagnoseEurope.service";

const EXAMINATIONS_URL = "/examinations";

export const examinationService = {
  fetchExaminations: async (payload: TListReq & { filter?: IFilter }) => {
    console.log("iiiiiiiiiiiii", payload);
    const queryParams = generateQuery(payload);
    const res = await fetchApi.get<IExamination[]>({
      url: EXAMINATIONS_URL + queryParams,
    });
    if ("paginate" in res) return res;
    else
      return {
        success: false,
        message: "Failed to fetch examinations.",
      };
  },

  fetchExaminationById: async (id: number) => {
    const res = await fetchApi.get<IExamination>({
      url: `${EXAMINATIONS_URL}/${id}`,
    });
    return res;
  },

  createExamination: async (data: IExamination) => {
    const res = await fetchApi.post<IExamination>({
      url: EXAMINATIONS_URL,
      data,
    });
    console.log("createExamination", res);
    return res;
  },

  updateExamination: async (id: number, data: Partial<IExamination>) => {
    const res = await fetchApi.put<IExamination>({
      url: `${EXAMINATIONS_URL}/${id}`,
      data: data as IExamination,
    });
    return res;
  },

  deleteExamination: async (id: number) => {
    const res = await fetchApi.delete<null>({
      url: `${EXAMINATIONS_URL}/${id}`,
    });
    return res;
  },
};
