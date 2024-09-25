import {
  IAddPatientDiagnose,
  IAddPatientEuropeDiagnose,
  ICreatePatientDiagnoseHistory,
  ICreatePatientTanHistory,
  IPatient,
  IPatientDiagnosesResponse,
  IPatientTanHistory,
  IPatientTanHistoryGrouped,
} from "./_types";
import { fetchApi } from "@/common/fetch/fetchCrud";
import { generateQuery } from "@/common/fetch/queryGenerator";
import { IFilter } from "../diagnoseEurope/diagnoseEurope.service";

const PATIENTS_URL = "/patients";

export const patientService = {
  fetchPatients: async (payload: TListReq & { filter?: IFilter }) => {
    const queryParams = generateQuery(payload);
    const res = await fetchApi.get<IPatient[]>({
      url: PATIENTS_URL + queryParams,
    });
    if ("paginate" in res) return res;
    else
      return {
        success: false,
        message: "Failed to fetch patient.",
      };
  },
  fetchPatientById: async (id: number) => {
    const res = await fetchApi.get<IPatient>({
      url: `${PATIENTS_URL}/${id}`,
    });
    return res;
  },

  createPatient: async (data: IPatient) => {
    const res = await fetchApi.post<IPatient>({
      url: PATIENTS_URL,
      data,
    });
    console.log("createPatient", res);
    return res;
  },

  updatePatient: async (id: number, data: Partial<IPatient>) => {
    const res = await fetchApi.put<IPatient>({
      url: `${PATIENTS_URL}/${id}`,
      data: data as IPatient,
    });
    return res;
  },

  deletePatient: async (id: number) => {
    const res = await fetchApi.delete<null>({
      url: `${PATIENTS_URL}/${id}`,
    });
    return res;
  },

  fetchPatientDiagnoses: async (payload: { id: number }) => {
    const res = await fetchApi.get<IPatientDiagnosesResponse>({
      url: `/patientDiagnose/patientDetail?patientId=${payload?.id}`,
    });
    return {
      success: true,
      data: res?.data,
    };
  },

  addPatientDiagnoses: async (data: IAddPatientDiagnose) => {
    const res = await fetchApi.post<any>({
      url: "/patientDiagnose",
      data,
    });
    return res;
  },
  deletePatientDiagnose: async (payload: IAddPatientDiagnose) => {
    const { patientId, diagnoseId } = payload;
    const res = await fetchApi.delete<IAddPatientDiagnose>({
      url: `/patientDiagnose`,
      data: {
        patientId,
        diagnoseId,
      },
    });
    return res;
  },

  addPatientEuropeDiagnoses: async (data: IAddPatientEuropeDiagnose) => {
    const res = await fetchApi.post<any>({
      url: "/patientEuropeDiagnose",
      data,
    });
    return res;
  },
  deletePatientEuropeDiagnose: async (payload: IAddPatientEuropeDiagnose) => {
    const { patientId, diagnoseEuropeId } = payload;
    const res = await fetchApi.delete<IAddPatientEuropeDiagnose>({
      url: "/patientEuropeDiagnose",
      data: {
        patientId,
        diagnoseEuropeId,
      },
    });
    return res;
  },
  getPatientTanHistories: async (
    payload: TListReq & { id: number; filter?: IFilter }
  ) => {
    const queryParams = generateQuery(payload);

    const res = await fetchApi.get<IPatientTanHistoryGrouped>({
      url: `/tanHistory/patient/${payload?.id}` + queryParams,
    });
    if ("paginate" in res) return res;
    else
      return {
        success: false,
        message: "Failed to fetch patientTanHistory",
      };
  },
  addPatientTanHistory: async (payload: ICreatePatientTanHistory) => {
    const res = await fetchApi.post<any>({
      url: "/tanHistory",
      data: payload,
    });
    return res;
  },
  updatePatientTanHistory: async (
    id: number,
    data: Partial<ICreatePatientTanHistory>
  ) => {
    const res = await fetchApi.put<IPatient>({
      url: `/tanHistory/${id}`,
      data: data as IPatient,
    });
    return res;
  },

  getPatientDiagnoseHistories: async (
    payload: TListReq & { id: number; filter?: IFilter }
  ) => {
    const queryParams = generateQuery(payload);

    const res = await fetchApi.get<IPatientTanHistory[]>({
      url: `/diagnoseHistory/patient/${payload?.id}` + queryParams,
    });
    if ("paginate" in res) return res;
    else
      return {
        success: false,
        message: "Failed to fetch patientTanHistory",
      };
  },
  addPatientDiagnoseHistory: async (payload: ICreatePatientDiagnoseHistory) => {
    const res = await fetchApi.post<any>({
      url: "/diagnoseHistory",
      data: payload,
    });
    return res;
  },

  getPatientsMonthByMonth: async (payload: {
    min: string;
    max: string;
    firstTime: boolean;
  }) => {
    const { min, max, firstTime } = payload;
    const res = await fetchApi.get<any>({
      url:
        PATIENTS_URL + `/byMonth?min=${min}&max=${max}&firstTime=${firstTime}`,
    });
    return res;
  },
  getPatientsMonthByAge: async (payload: {
    min: string;
    max: string;
    firstTime: boolean;
  }) => {
    const { min, max, firstTime } = payload;
    const res = await fetchApi.get<any>({
      url:
        PATIENTS_URL +
        `/byMonth/categorizedByAge?min=${min}&max=${max}&firstTime=${firstTime}`,
    });
    return res;
  },
  getPatientsMonthByDay: async (payload: {
    date: string;
    firstTime: boolean;
  }) => {
    const { date, firstTime } = payload;
    const res = await fetchApi.get<any>({
      url: PATIENTS_URL + `/byMonthByDay?date=${date}&firstTime=${firstTime}`,
    });
    return res;
  },
};
