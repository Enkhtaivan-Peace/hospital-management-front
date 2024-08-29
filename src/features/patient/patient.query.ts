import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { patientService } from "./patient.service";
import { message } from "antd";
import {
  IAddPatientDiagnose,
  IAddPatientEuropeDiagnose,
  ICreatePatientTanHistory,
  IPatient,
} from "./_types";
import { useRouter } from "next/navigation";
import { IUrlParams } from "@/common/pagination/usePaginate";

export const PATIENT_TAN_HISTORIES_CACHE = "patient-tan-histories";

export const usePatients = (props: {
  urlParams?: IUrlParams;
  page: number;
  limit: number;
  items: any;
}) => {
  const { items, page, limit } = props;
  return useQuery({
    queryKey: ["patients", { items, page, limit }],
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
    queryKey: [`patient-detail-${id}`, { id }],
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
      queryClient.invalidateQueries({ queryKey: ["patients"] });
      callback && callback();

      if (data?.data) {
        router.replace("/admin/patients/" + data?.data.id + "?from=patientAdd");
      }
    },
    onError: (error: any) => {
      console.error("error:::", error);
      message.error("Үйлчлүүлэгч нэмэхэд алдаа гарлаа!");
    },
  });
};

export const useUpdatePatient = ({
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
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (updatedData: Partial<IPatient>) => {
      return patientService.updatePatient(id, updatedData);
    },
    onSuccess: () => {
      const messageText =
        msg?.successMsg ?? "Үйлчлүүлэгч амжилттай шинэчлэгдлээ!";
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
          queryKey: ["patients"],
        });
      callback && callback();
    },
    onError: () => {
      message.error("Үйлчлүүлэгч засахад алдаа гарлаа!");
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
      queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
    onError: () => {
      message.error("Үйлчлүүлэгч устгахад алдаа гарлаа!");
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

export const useAddPatientDiagnose = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IAddPatientDiagnose) =>
      patientService.addPatientDiagnoses(data),
    onSuccess: (newDiagnose) => {
      queryClient.invalidateQueries({
        queryKey: [`patient-diagnoses`],
      });
      message.success("Үйлчлүүлэгч рүү онош нэмэгдлээ!");
    },

    onError: (error: any) => {
      console.error("Error:", error);
      message.error("Үйлчлүүлэгч рүү онош алдаа гарлаа!");
    },
  });
};

export const useAddPatientEuropeDiagnose = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IAddPatientEuropeDiagnose) =>
      patientService.addPatientEuropeDiagnoses(data),
    onSuccess: (newDiagnose) => {
      queryClient.invalidateQueries({
        queryKey: [`patient-diagnoses`],
      });
      message.success("Үйлчлүүлэгч рүү онош нэмэгдлээ!");
    },

    onError: (error: any) => {
      console.error("Error:", error);
      message.error("Үйлчлүүлэгч рүү онош алдаа гарлаа!");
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
      message.error("Үйчлүүлэгчээс онош хасахад алдаа гарлаа!");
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
      message.error("Үйчлүүлэгчээс онош хасахад алдаа гарлаа!");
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
  return useQuery({
    queryKey: [PATIENT_TAN_HISTORIES_CACHE, { items, page, limit }],
    queryFn: async () => {
      const res = patientService.getPatientTanHistories({
        id: patientId,
        page,
        limit,
        search: items.searchText,
        fieldName: items.searchedColumn,
      });
      return res;
    },
  });
};

export const useCreatePatientTanHistory = ({
  callback,
}: {
  callback?: () => void;
}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ICreatePatientTanHistory) =>
      patientService.addPatientTanHistory(data),
    onSuccess: (data) => {
      message.success("Тан уусан түүх нэмэгдлээ!");
      queryClient.invalidateQueries({
        queryKey: [PATIENT_TAN_HISTORIES_CACHE],
      });
      callback && callback();
    },
    onError: (error: any) => {
      message.error("Тан уусан түүх нэмэхэд алдаа гарлаа!");
    },
  });
};
