import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { tanService } from "./tan.service";
import { message } from "antd";
import { ICreateTan, ITan } from "./_type";
import { useRouter } from "next/navigation";
import { IUrlParams } from "@/common/pagination/usePaginate";

export const TAN_LIST_CACHE = "tans";

export const useTans = (props: {
  urlParams?: IUrlParams;
  page?: number;
  limit?: number;
  items?: any;
  doSearch?: boolean;
}) => {
  const { items, page, limit, doSearch } = props;

  return useQuery({
    queryKey: [TAN_LIST_CACHE, { page, limit, doSearch }],
    queryFn: async () => {
      const res = tanService.fetchTans({
        page,
        limit,
        search: items.searchText,
      });
      return res;
    },
  });
};

export const useTanById = (id: number) => {
  return useQuery({
    queryKey: [`tan-detail-${id}`, { id }],
    queryFn: async () => {
      const res = await tanService.fetchTanById({ id });
      return res;
    },
  });
};

export const useCreateTan = ({ callback }: { callback?: () => void }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ICreateTan) => tanService.createTan(data),
    onSuccess: (data) => {
      message.success("Тан амжилттай үүсгэгдлээ!");
      queryClient.invalidateQueries({ queryKey: [TAN_LIST_CACHE] });
      callback && callback();

      if (data?.data) {
        router.push("/admin/tans/" + data?.data.id);
      }
    },
    onError: (error: any) => {
      if (
        error.message === "Тангийн нэр талбарын утга давхардахгүй байх ёстой"
      ) {
        error.message = "Өмнө нь ийм нэртэй тан бүртгэгдсэн байна!";
      }
      message.error(error.message || "Тан нэмэхэд алдаа гарлаа");
    },
  });
};

export const useUpdateTan = ({
  id,
  callback,
}: {
  id: number;
  callback?: () => void;
}) => {
  const router = useRouter();
  return useMutation({
    mutationFn: (editedTan: Partial<ITan>) => {
      return tanService.editTan({ id, data: editedTan });
    },
    onSuccess: () => {
      message.success("Тан амжилттай шинэчлэгдлээ!");
      router.push("/admin/tans");
      callback && callback();
    },
    onError: () => {
      message.error("Тан засахад алдаа гарлаа!");
    },
  });
};

export const useDeleteTan = ({
  id,
  callback,
}: {
  id: number;
  callback?: () => void;
}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => {
      return tanService.deleteTan(id);
    },
    onSuccess: () => {
      message.success("Тан устгагдлаа");
      queryClient.invalidateQueries({ queryKey: [TAN_LIST_CACHE] });
      callback && callback();
    },
    onError: () => {
      message.error("Тан устгахад алдаа гарлаа!");
    },
  });
};

// export const useDiagnosePatients = ({
//   diagnoseId,
//   filter,
//   page,
//   limit,
// }: {
//   diagnoseId: number;
//   filter?: { type: keyof IPatient; val: string };
//   page: number;
//   limit: number;
// }) => {
//   return useQuery({
//     queryKey: [
//       `diagnose-${diagnoseId}-patients`,
//       { diagnoseId, filter, page, limit },
//     ],
//     queryFn: async () => {
//       const res = await tanService.fetchDiagnosePatients({
//         diagnoseId,
//         filter,
//         page,
//         limit,
//       });
//       return res;
//     },
//   });
// };
