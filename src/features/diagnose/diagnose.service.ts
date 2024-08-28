import { generateQuery } from "@/common/fetch/queryGenerator";
import { IDiagnose } from "./_type";
import { fetchApi } from "@/common/fetch/fetchCrud";
import { IPatient } from "../patient/_types";

export const diagnoseService = {
  fetchDiagnoseById: async (payload: { id: number }) => {
    const { id } = payload;
    const res = await fetchApi.get<IDiagnose>({
      url: "/diagnoses/" + id,
    });
    return res;
  },
  fetchDiagnoses: async (payload: TListReq) => {
    const thePayload = {
      ...payload,
      fieldName: "name",
    };
    const queryParams = generateQuery(thePayload);
    const res = await fetchApi.get<IDiagnose[]>({
      url: "/diagnoses" + queryParams,
    });
    if ("paginate" in res) {
      return res;
    } else {
      return { success: false, message: "Failed to fetch diagnoses." };
    }
  },
  fetchDiagnosePatients: async (
    payload: TListReq & {
      diagnoseId: number;
      filter?: {
        type: keyof IPatient;
        val: string;
      };
    }
  ) => {
    console.log("filter", payload);

    const thePayload = {
      ...payload,
      // ...(payload.filter && { filter: payload.filter }),
    };
    const queryParams = generateQuery(thePayload);
    const res = await fetchApi.get<any>({
      url: "/patientDiagnose/diagnoseDetail" + queryParams,
    });
    return res;
  },

  createDiagnose: async (payload: any) => {
    const res = await fetchApi.post<IDiagnose>({
      url: "/diagnoses",
      data: payload,
    });
    return res;
  },
  editDiagnose: async (payload: { id: number; data: any }) => {
    const res = await fetchApi.put<IDiagnose>({
      url: "/diagnoses/" + payload.id,
      data: payload.data,
    });
    return res;
  },
  deleteDiagnose: async (id: number) => {
    const res = await fetchApi.delete<any>({
      url: "/diagnoses/" + id,
    });
    return res;
  },
};
