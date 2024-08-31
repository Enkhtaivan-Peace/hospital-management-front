"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { diagnoseHistoryService } from "./diagnoseHistory.service";
import { message } from "antd";
import { PATIENT_DIAGNOSE_HISTORY_CACHE } from "../patient.query";
import { IPatientDiagnoseHistory } from "../_types";

export const useUpdatePatientDiagnoseHistory = ({
  id,
  isReFetch,
  isListFetch,
  callback,
  msg,
}: {
  id: number;
  isReFetch?: boolean;
  isListFetch?: boolean;
  msg?: {
    successMsg?: string;
    type?: "warning" | "success" | "error" | "info";
  };
  callback?: () => void;
}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (updatedData: Partial<IPatientDiagnoseHistory>) => {
      return diagnoseHistoryService.updateDiagnoseHistoryById({
        id,
        data: updatedData,
      });
    },
    onSuccess: () => {
      const messageText = msg?.successMsg ?? "Оношийн түүх шинэчлэгдлээ!";
      if (msg?.type === "success") {
        message.success(messageText);
      } else if (msg?.type === "warning") {
        message.warning(messageText);
      }
      isReFetch &&
        queryClient.invalidateQueries({
          queryKey: [`patient-detail-${id}`, { id }],
        });

      isListFetch &&
        queryClient.invalidateQueries({
          queryKey: [PATIENT_DIAGNOSE_HISTORY_CACHE],
        });
      callback && callback();
    },
    onError: (err: any) => {
      message.error(err.message || "Үйлчлүүлэгч засахад алдаа гарлаа!");
    },
  });
};

export const useDeleteDiagnoseHistoryById = ({
  id,
  callback,
}: {
  id: number;
  callback?: () => void;
}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => {
      return diagnoseHistoryService.deleteDiagnoseHistoryById({
        id,
      });
    },
    onSuccess: () => {
      callback && callback();
      message.success("Оношын түүх устгагдлаа");
      queryClient.invalidateQueries({
        queryKey: [PATIENT_DIAGNOSE_HISTORY_CACHE],
      });
    },
    onError: (error: any) => {
      message.error(error.message || "Оношын түүх устгахад алдаа гарлаа!");
    },
  });
};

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
      message.error(error.message || "Оношын түүхүүд устгахад алдаа гарлаа!");
    },
  });
};
