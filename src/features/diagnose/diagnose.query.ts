import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { diagnoseService } from "./diagnose.service";
import { message } from "antd";
import { IDiagnose } from "./_type";
import { useRouter } from "next/navigation";
import { IUrlParams } from "@/common/pagination/usePaginate";
import { IPatient } from "../patient/_types";

export const useDiagnoses = (props: {
  urlParams?: IUrlParams;
  page?: number;
  limit?: number;
  items?: any;
}) => {
  const { items, page, limit } = props;
  return useQuery({
    queryKey: ["diagnoses", { items, page, limit }],
    queryFn: async () => {
      const res = diagnoseService.fetchDiagnoses({
        page,
        limit,
        search: items.searchText,
        fieldName: items.searchedColumn,
      });
      return res;
    },
  });
};

export const useDiagnoseById = (id: number) => {
  return useQuery({
    queryKey: [`diagnose-detail-${id}`, { id }],
    queryFn: async () => {
      const res = await diagnoseService.fetchDiagnoseById({ id });
      return res;
    },
  });
};

export const useCreateDiagnose = ({ callback }: { callback?: () => void }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IDiagnose) => diagnoseService.createDiagnose(data),
    onSuccess: (data) => {
      message.success("Диагноз амжилттай үүсгэгдлээ!");
      queryClient.invalidateQueries({ queryKey: ["diagnoses"] });
      callback && callback();

      if (data?.data) {
        router.push("/admin/diagnoses/" + data?.data.id);
      }
    },
    onError: (error: any) => {
      console.error("error:::", error);
      message.error("Диагноз нэмэхэд алдаа гарлаа!");
    },
  });
};

export const useUpdateDiagnose = ({
  id,
  data,
}: {
  id: number;
  data: Partial<IDiagnose>;
}) => {
  const router = useRouter();
  return useMutation({
    mutationFn: () => {
      return diagnoseService.editDiagnose({ id, data });
    },
    onSuccess: () => {
      message.success("Диагноз амжилттай шинэчлэгдлээ!");
      router.push("/admin/diagnoses");
    },
    onError: () => {
      message.error("Диагноз засахад алдаа гарлаа!");
    },
  });
};

export const useDeleteDiagnose = ({
  id,
  callback,
}: {
  id: number;
  callback?: () => void;
}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => {
      return diagnoseService.deleteDiagnose(id);
    },
    onSuccess: () => {
      callback && callback();
      message.success("Диагноз устгагдлаа");
      queryClient.invalidateQueries({ queryKey: ["diagnoses"] });
    },
    onError: () => {
      message.error("Диагноз устгахад алдаа гарлаа!");
    },
  });
};

export const useDiagnosePatients = ({
  diagnoseId,
  filter,
  page,
  limit,
}: {
  diagnoseId: number;
  filter?: { type: keyof IPatient; val: string };
  page: number;
  limit: number;
}) => {
  return useQuery({
    queryKey: [
      `diagnose-${diagnoseId}-patients`,
      { diagnoseId, filter, page, limit },
    ],
    queryFn: async () => {
      const res = await diagnoseService.fetchDiagnosePatients({
        diagnoseId,
        filter,
        page,
        limit,
      });
      return res;
    },
  });
};
