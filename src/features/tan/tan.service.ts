import { generateQuery } from "@/common/fetch/queryGenerator";
import { ITan } from "./_type";
import { fetchApi } from "@/common/fetch/fetchCrud";
import { IPatient } from "../patient/_types";

const TAN_URL = "/tan";
export const tanService = {
  fetchTanById: async (payload: { id: number }) => {
    const { id } = payload;
    const res = await fetchApi.get<ITan>({
      url: `${TAN_URL}/` + id,
    });
    return res;
  },
  fetchTans: async (payload: TListReq) => {
    const thePayload = {
      ...payload,
      fieldName: "name",
    };
    const queryParams = generateQuery(thePayload);
    const res = await fetchApi.get<ITan[]>({
      url: TAN_URL + queryParams,
    });
    if ("paginate" in res) {
      return res;
    } else {
      return { success: false, message: "Failed to fetch diagnoses." };
    }
  },
  fetchTanPatients: async (
    payload: TListReq & {
      diagnoseId: number;
      filter?: {
        type: keyof IPatient;
        val: string;
      };
    }
  ) => {
    const thePayload = {
      ...payload,
      ...(payload.filter && { filter: payload.filter }),
    };

    const queryParams = generateQuery(thePayload);
    const res = await fetchApi.get<any>({
      url: "/patientDiagnose/diagnoseDetail" + queryParams,
    });
    return res;
  },

  createTan: async (payload: any) => {
    const res = await fetchApi.post<ITan>({
      url: TAN_URL,
      data: payload,
    });
    return res;
  },
  editTan: async (payload: { id: number; data: any }) => {
    const res = await fetchApi.put<ITan>({
      url: `${TAN_URL}/` + payload.id,
      data: payload.data,
    });
    return res;
  },
  deleteTan: async (id: number) => {
    const res = await fetchApi.delete<any>({
      url: `${TAN_URL}/` + id,
    });
    return res;
  },
};
