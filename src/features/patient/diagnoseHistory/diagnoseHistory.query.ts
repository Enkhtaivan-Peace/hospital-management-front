"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { diagnoseHistoryService } from "./diagnoseHistory.service";
import { message } from "antd";
import { PATIENT_DIAGNOSE_HISTORY_CACHE } from "../patient.query";

export const useDeleteDiagnoseHistories = ({
  diagnoseId,
  callback,
}: {
  diagnoseId: number;
  callback?: () => void;
}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => {
      return diagnoseHistoryService.deleteDiagnoseHistories({
        diagnoseId,
      });
    },
    onSuccess: () => {
      callback && callback();
      message.success("Оношын түүхүүд устгагдлаа");
      queryClient.invalidateQueries({
        queryKey: [PATIENT_DIAGNOSE_HISTORY_CACHE],
      });
    },
    onError: (error: any) => {
      message.error(error.message || "Оношын түүхүүд алдаа гарлаа!");
    },
  });
};
