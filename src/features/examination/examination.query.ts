// examination.query.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { examinationService } from "./examination.service";
import { message } from "antd";
import { IExamination } from "./_types";
import { useRouter } from "next/navigation";
import { IUrlParams } from "@/common/pagination/usePaginate";

export const useExaminations = (props: {
  urlParams?: IUrlParams;
  page: number;
  limit: number;
  items: any;
}) => {
  const { items, page, limit } = props;
  return useQuery({
    queryKey: ["examinations", { items, page, limit }],
    queryFn: async () => {
      const res = await examinationService.fetchExaminations({
        page,
        limit,
        search: items.searchText,
        fieldName: items.searchedColumn,
        sort: items.sort,
      });
      return res;
    },
  });
};

export const useFilterExaminations = (props: {
  urlParams?: IUrlParams;
  page: number;
  limit: number;
  items: any;
}) => {
  const { items, page, limit } = props;
  const filter = items?.filter || {};
  console.log("useFilterExaminations", items);
  return useQuery({
    queryKey: ["examinations", { items, page, limit }],
    queryFn: async () => {
      const res = await examinationService.fetchExaminations({
        page,
        limit,
        // search: items.searchText,
        // fieldName: items.searchedColumn,
        // sort: items.sort,
        filter,
      });
      return res;
    },
  });
};

export const useExaminationById = (id: number) => {
  return useQuery({
    queryKey: [`examination-detail`, { id }],
    queryFn: async () => {
      const res = await examinationService.fetchExaminationById(id);
      return res;
    },
  });
};

export const useCreateExamination = ({
  callback,
  fromPatientDetail,
}: {
  callback?: () => void;
  fromPatientDetail?: boolean;
}) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: IExamination) =>
      examinationService.createExamination(data),
    onSuccess: (data) => {
      message.success("Шинжилгээ амжилттай үүсгэгдлээ!");
      queryClient.invalidateQueries({ queryKey: ["examinations"] });
      callback && callback();
      console.log("fromPatientDetail", fromPatientDetail);
      if (data?.data) {
        const url = fromPatientDetail
          ? "patients/" + data?.data.patientId
          : "examinations";
        console.log("url", url);
        router.push("/admin/" + url);
      }
    },
    onError: (error: any) => {
      console.error("error:::", error);
      message.error("Шинжилгээ нэмэхэд алдаа гарлаа!");
    },
  });
};

export const useUpdateExamination = ({
  id,
  data,
}: {
  id: number;
  data?: Partial<IExamination>;
}) => {
  const router = useRouter();

  return useMutation({
    mutationFn: (updatedData: any) => {
      console.log("ffff", updatedData);
      return examinationService.updateExamination(id, updatedData);
    },
    onSuccess: () => {
      message.success("Шинжилгээ амжилттай шинэчлэгдлээ!");
      router.push("/admin/examinations");
    },
    onError: (err: any) => {
      console.error("aaa", err);
      message.error(err?.message);
    },
  });
};

export const useDeleteExamination = (id: number) => {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: () => {
      return examinationService.deleteExamination(id);
    },
    onSuccess: (data) => {
      message.success("Шинжилгээ устгагдлаа");
      queryClient.invalidateQueries({
        queryKey: ["examinations-detail", { id }],
      });
      queryClient.invalidateQueries({ queryKey: ["examinations"] });

      if (data) {
        router.push("/admin/examinations");
      }
    },
    onError: () => {
      message.error("Шинжилгээ устгахад алдаа гарлаа!");
    },
  });
};
