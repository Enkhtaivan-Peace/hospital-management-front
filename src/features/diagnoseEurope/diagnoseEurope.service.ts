import { generateQuery } from "@/common/fetch/queryGenerator";
import { IDiagnose, IDiagnoseDetailPatientsRes } from "./_type";
import { fetchApi } from "@/common/fetch/fetchCrud";
import { IPatient } from "../patient/_types";

export interface IFilter {
  type: keyof IPatient;
  val: string;
}
export const diagnoseEuropeService = {
  fetchDiagnoseById: async (payload: { id: number }) => {
    const { id } = payload;
    const res = await fetchApi.get<IDiagnose>({
      url: "/europeDiagnoses/" + id,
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
      url: "/europeDiagnoses" + queryParams,
    });
    if ("paginate" in res) {
      return res; // Return the response with pagination
    } else {
      return { success: false, message: "Failed to fetch diagnoses." };
    }
  },
  fetchDiagnosePatients: async (
    payload: TListReq & {
      diagnoseId: number;
      filter?: IFilter;
    }
  ) => {
    const thePayload = {
      ...payload,
      ...(payload.filter && { filter: payload.filter }),
    };

    const queryParams = generateQuery(thePayload);
    const res = await fetchApi.get<any>({
      url: "/patientEuropeDiagnose/diagnoseDetail?" + queryParams,
    });
    return res;
  },

  createDiagnose: async (payload: any) => {
    const res = await fetchApi.post<IDiagnose>({
      url: "/europeDiagnoses",
      data: payload,
    });
    return res;
  },
  editDiagnose: async (payload: { id: number; data: any }) => {
    const res = await fetchApi.put<IDiagnose>({
      url: "/europeDiagnoses/" + payload.id,
      data: payload.data,
    });
    return res;
  },
};
