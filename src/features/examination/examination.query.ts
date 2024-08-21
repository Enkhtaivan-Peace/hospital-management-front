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
      });
      return res;
    },
  });
};

export const useExaminationById = (id: number) => {
  return useQuery({
    queryKey: [`examination-detail-${id}`, { id }],
    queryFn: async () => {
      const res = await examinationService.fetchExaminationById(id);
      return res;
    },
  });
};

export const useCreateExamination = ({
  callback,
}: {
  callback?: () => void;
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

      if (data?.data) {
        router.push("/admin/examinations/");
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
  data: Partial<IExamination>;
}) => {
  const router = useRouter();

  return useMutation({
    mutationFn: () => {
      return examinationService.updateExamination(id, data);
    },
    onSuccess: () => {
      message.success("Шинжилгээ амжилттай шинэчлэгдлээ!");
      router.push("/admin/examinations");
    },
    onError: () => {
      message.error("Шинжилгээ засахад алдаа гарлаа!");
    },
  });
};

export const useDeleteExamination = (id: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => {
      return examinationService.deleteExamination(id);
    },
    onSuccess: () => {
      message.success("Шинжилгээ устгагдлаа");
      queryClient.invalidateQueries({ queryKey: ["examinations"] });
    },
    onError: () => {
      message.error("Шинжилгээ устгахад алдаа гарлаа!");
    },
  });
};
