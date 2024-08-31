import { fetchApi } from "@/common/fetch/fetchCrud";
import {
  ICreatePatientDiagnoseHistory,
  IPatientDiagnoseHistory,
} from "../_types";

export const diagnoseHistoryService = {
  updateDiagnoseHistoryById: async (payload: {
    id: number;
    data: Partial<ICreatePatientDiagnoseHistory>;
  }) => {
    const { id, data } = payload;
    const res = await fetchApi.put<IPatientDiagnoseHistory>({
      url: `/diagnoseHistory/${id}`,
      data: data as IPatientDiagnoseHistory,
    });
    return res;
  },

  async deleteDiagnoseHistories(payload: { diagnoseId: number }) {
    const { diagnoseId } = payload;
    const res = await fetchApi.delete({
      url: "/diagnoseHistory?diagnoseId=" + diagnoseId,
    });
    return res;
  },
  async deleteDiagnoseHistoryById(payload: { id: number }) {
    const { id } = payload;
    const res = await fetchApi.delete({
      url: "/diagnoseHistory/" + id,
    });
    return res;
  },
};
