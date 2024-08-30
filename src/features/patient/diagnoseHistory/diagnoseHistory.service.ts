import { fetchApi } from "@/common/fetch/fetchCrud";

export const diagnoseHistoryService = {
  async deleteDiagnoseHistories(payload: { diagnoseId: number }) {
    const { diagnoseId } = payload;
    const res = await fetchApi.delete({
      url: "/diagnoseHistory?diagnoseId=" + diagnoseId,
    });
    return res;
  },
};
