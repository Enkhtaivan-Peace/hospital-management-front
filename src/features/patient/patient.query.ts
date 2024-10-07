import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { patientService } from "./patient.service";
import { message } from "antd";
import {
  IAddPatientDiagnose,
  IAddPatientEuropeDiagnose,
  ICreatePatientDiagnoseHistory,
  ICreatePatientTanHistory,
  IPatient,
} from "./_types";
import { useRouter } from "next/navigation";
import { IUrlParams } from "@/common/pagination/usePaginate";
import useSaveScroll from "@/common/scroll/useSaveScroll";

export const PATIENT_TAN_HISTORIES_CACHE = "patient-tan-histories";
export const PATIENTS_CACHE = "patients";
export const PATIENT_DIAGNOSE_HISTORY_CACHE = "patient-diagnose-histories";

export const usePatients = (props: {
  urlParams?: IUrlParams;
  page: number;
  limit: number;
  items: any;
}) => {
  const { items, page, limit } = props;
  return useQuery({
    queryKey: [PATIENTS_CACHE, { items, page, limit }],
    queryFn: async () => {
      const res = patientService.fetchPatients({
        page,
        limit,
        search: items.searchText,
        fieldName: items.searchedColumn,
      });
      return res;
    },
  });
};

export const usePatientById = (id: number) => {
  return useQuery({
    queryKey: [`patient-detail-${id}`],
    queryFn: async () => {
      const res = await patientService.fetchPatientById(id);
      return res;
    },
  });
};

export const useCreatePatient = ({ callback }: { callback?: () => void }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IPatient) => patientService.createPatient(data),
    onSuccess: (data) => {
      message.success("Үйлчлүүлэгч амжилттай үүсгэгдлээ!");
      queryClient.invalidateQueries({ queryKey: [PATIENTS_CACHE] });
      callback && callback();

      if (data?.data) {
        router.replace("/admin/patients/" + data?.data.id + "?from=patientAdd");
      }
    },
    onError: (error: any) => {
      message.error(error.message || "Үйлчлүүлэгч нэмэхэд алдаа гарлаа!");
    },
  });
};

export const useUpdatePatient = ({
  id,
  isReFetch,
  isListFetch,
  callback,
  msg,
  hideMsg,
}: {
  id: number;
  isReFetch?: boolean;
  isListFetch?: boolean;
  msg?: {
    successMsg?: string;
    type?: "warning" | "success" | "error" | "info";
  };
  hideMsg?: boolean;
  callback?: () => void;
}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (updatedData: Partial<IPatient>) => {
      return patientService.updatePatient(id, updatedData);
    },
    onSuccess: () => {
      const messageText =
        msg?.successMsg ?? "Үйлчлүүлэгч амжилттай шинэчлэгдлээ!";

      if (!hideMsg) {
        if (msg?.type === "success") {
          message.success(messageText);
        } else if (msg?.type === "warning") {
          message.warning(messageText);
        }
      }
      isReFetch &&
        queryClient.invalidateQueries({
          queryKey: [`patient-detail-${id}`],
        });

      isListFetch &&
        queryClient.invalidateQueries({
          queryKey: [PATIENTS_CACHE],
        });
      callback && callback();
    },
    onError: (err: any) => {
      message.error(err.message || "Үйлчлүүлэгч засахад алдаа гарлаа!");
    },
  });
};

export const useDeletePatient = (id: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => {
      return patientService.deletePatient(id);
    },
    onSuccess: () => {
      message.success("Үйлчлүүлэгч устгагдлаа");
      queryClient.invalidateQueries({ queryKey: [PATIENTS_CACHE] });
    },
    onError: (err: any) => {
      message.error(err.message || "Үйлчлүүлэгч устгахад алдаа гарлаа!");
    },
  });
};

export const usePatientDiagnoses = (id: number) => {
  return useQuery({
    queryKey: [`patient-diagnoses`],
    queryFn: async () => {
      const res = await patientService.fetchPatientDiagnoses({ id });
      return res;
    },
  });
};

export const useAddPatientDiagnose = (payload: { hideMsg?: boolean }) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IAddPatientDiagnose) =>
      patientService.addPatientDiagnoses(data),
    onSuccess: (newDiagnose) => {
      queryClient.invalidateQueries({
        queryKey: [`patient-diagnoses`],
      });
      !payload.hideMsg && message.success("Үйлчлүүлэгч рүү онош нэмэгдлээ!");
    },

    onError: (error: any) => {
      console.error("Error:", error);
      message.error(error.message || "Үйлчлүүлэгч рүү онош алдаа гарлаа!");
    },
  });
};

export const useAddPatientEuropeDiagnose = (payload: { hideMsg?: boolean }) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IAddPatientEuropeDiagnose) =>
      patientService.addPatientEuropeDiagnoses(data),
    onSuccess: (newDiagnose) => {
      queryClient.invalidateQueries({
        queryKey: [`patient-diagnoses`],
      });
      !payload?.hideMsg && message.success("Үйлчлүүлэгч рүү онош нэмэгдлээ!");
    },

    onError: (error: any) => {
      console.error("Error:", error);
      message.error(error.message || "Үйлчлүүлэгч рүү онош алдаа гарлаа!");
    },
  });
};

export const useDeleteDiagnosePatient = (payload: IAddPatientDiagnose) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => {
      return patientService.deletePatientDiagnose(payload);
    },
    onSuccess: () => {
      message.success("Үйчлүүлэгчээс оношийг хаслаа");
      queryClient.invalidateQueries({ queryKey: ["patient-diagnoses"] });
    },
    onError: (error: any) => {
      message.error(
        error.message || "Үйчлүүлэгчээс онош хасахад алдаа гарлаа!"
      );
    },
  });
};

export const useDeleteEuropeDiagnosePatient = (
  payload: IAddPatientEuropeDiagnose
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => {
      return patientService.deletePatientEuropeDiagnose(payload);
    },
    onSuccess: () => {
      message.success("Үйчлүүлэгчээс оношийг хаслаа");
      queryClient.invalidateQueries({ queryKey: ["patient-diagnoses"] });
    },
    onError: (error: any) => {
      message.error(
        error.message || "Үйчлүүлэгчээс онош хасахад алдаа гарлаа!"
      );
    },
  });
};

export const usePatientTanHistories = (props: {
  urlParams?: IUrlParams;
  patientId: number;
  page: number;
  limit: number;
  items: any;
}) => {
  const { items, page, limit, patientId } = props;
  const scrollPositionRef = useSaveScroll();
  return useQuery({
    queryKey: [PATIENT_TAN_HISTORIES_CACHE],
    queryFn: async () => {
      const res = patientService.getPatientTanHistories({
        id: patientId,
        page,
        limit,
        search: items.searchText,
        fieldName: items.searchedColumn,
      });
      window.scrollTo(0, scrollPositionRef.current);
      return res;
    },
  });
};

export const useCreatePatientTanHistory = ({
  callback,
  msg,
}: {
  callback?: () => void;
  msg?: string;
}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ICreatePatientTanHistory) =>
      patientService.addPatientTanHistory(data),
    onSuccess: (data) => {
      message.success(msg || "Тан уусан түүх нэмэгдлээ!");
      queryClient.invalidateQueries({
        queryKey: [PATIENT_TAN_HISTORIES_CACHE],
      });
      callback && callback();
    },
    onError: (error: any) => {
      message.error(error.message || "Тан уусан түүх нэмэхэд алдаа гарлаа!");
    },
  });
};
export const useUpdatePatientTanHistory = ({ id }: { id: number }) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (updatedData: Partial<ICreatePatientTanHistory>) => {
      return patientService.updatePatientTanHistory(id, updatedData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [PATIENT_TAN_HISTORIES_CACHE],
      });
      message.success("Тангийн түүх засварлагдлаа!");
    },
    onError: (error: any) => {
      message.error(error.message || "Тангийн түүх засварлахад алдаа гарлаа!");
    },
  });
};

export const usePatientDiagnoseHistories = (props: {
  urlParams?: IUrlParams;
  patientId: number;
  page: number;
  limit: number;
  items: any;
}) => {
  const { items, page, limit, patientId } = props;
  const scrollPositionRef = useSaveScroll();
  return useQuery({
    queryKey: [PATIENT_DIAGNOSE_HISTORY_CACHE, { items, page, limit }],
    queryFn: async () => {
      const res = patientService.getPatientDiagnoseHistories({
        id: patientId,
        page,
        limit,
        search: items.searchText,
        fieldName: items.searchedColumn,
      });
      window.scrollTo(0, scrollPositionRef.current);
      return res;
    },
  });
};

export const useCreatePatientDiagnoseHistory = ({
  callback,
}: {
  callback?: () => void;
}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ICreatePatientDiagnoseHistory) =>
      patientService.addPatientDiagnoseHistory(data),
    onSuccess: (data) => {
      message.success("Оношийн түүх нэмэгдлээ!");
      queryClient.invalidateQueries({
        queryKey: [PATIENT_DIAGNOSE_HISTORY_CACHE],
      });
      callback && callback();
    },
    onError: (error: any) => {
      message.error(error.message || "Оношийн түүх нэмэхэд алдаа гарлаа!");
    },
  });
};

export const usePatientsMonthByDays = (payload: {
  date: string;
  firstTime: boolean;
  cacheName: string;
}) => {
  const { date, firstTime, cacheName } = payload;
  return useQuery({
    queryKey: [cacheName, date],
    queryFn: async () => {
      const res = patientService.getPatientsMonthByDay({ date, firstTime });
      return res;
    },
  });
};

export const usePatientsMonthByAge = (payload: {
  min: string;
  max: string;
  firstTime: boolean;
  cacheName: string;
}) => {
  const { min, max, firstTime, cacheName } = payload;
  return useQuery({
    queryKey: [cacheName, min, max],
    queryFn: async () => {
      const res = patientService.getPatientsMonthByAge({ min, max, firstTime });
      return res;
    },
    enabled: !!min && !!max,
  });
};
