import { useQuery } from "@tanstack/react-query";
import { IYearMonth, statsService } from "./stats.service";

export const HOME_STAT = "home-stats";
export const PATIENT_BYMONTH_STAT = "patient-by-month";
export const PATIENT_LASTWEEK_STAT = "patient-last-week";

export const useHomeStats = () => {
  return useQuery({
    queryKey: [HOME_STAT],
    queryFn: async () => {
      const res = statsService.getHomeStats();
      return res;
    },
  });
};

export const usePatientByMonth = ({ year, month }: IYearMonth) => {
  return useQuery({
    queryKey: [PATIENT_BYMONTH_STAT, { year, month }],
    queryFn: async () => {
      const res = statsService.getPatientByMonth({
        year,
        month,
      });
      return res;
    },
    enabled: !!year && !!month,
    staleTime: 60000,
  });
};

export const usePatientLastWeek = () => {
  return useQuery({
    queryKey: [PATIENT_LASTWEEK_STAT],
    queryFn: async () => {
      const res = statsService.getPatientLastWeek();
      return res;
    },
    staleTime: 60000,
  });
};
