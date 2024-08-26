import { fetchApi } from "@/common/fetch/fetchCrud";

export interface IYearMonth {
  year: string;
  month: string;
}
const STATS_URL = "/stats";

export const statsService = {
  getHomeStats: async () => {
    const res = await fetchApi.get<any>({ url: STATS_URL + "/home" });
    return res;
  },

  getPatientByMonth: async (payload: IYearMonth) => {
    const { year, month } = payload;
    const res = await fetchApi.get<any>({
      url: STATS_URL + `/patient/byMonth?year=${year}&month=${month}`,
    });
    return res;
  },

  getPatientLastWeek: async () => {
    const res = await fetchApi.get<any>({
      url: STATS_URL + `/patient/lastWeek`,
    });
    return res;
  },
};
