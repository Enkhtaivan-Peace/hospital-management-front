// examination.query.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { hService_Service } from "./hospitalService.service";
import { message } from "antd";
import { IHSERVICES } from "./_types";
import { useRouter } from "next/navigation";
import { IUrlParams } from "@/common/pagination/usePaginate";

export const H_SERVICES_CACHE_NAME = "h_services";
export const H_SERVICES_DETAIL_CACHE_NAME = "h_service_detail";

export const useHospitalServices = (props: {
  urlParams?: IUrlParams;
  page: number;
  limit: number;
  items: any;
}) => {
  const { items, page, limit } = props;

  return useQuery({
    queryKey: [H_SERVICES_CACHE_NAME, { items, page, limit }],
    queryFn: async () => {
      const res = await hService_Service.fetch_H_Services({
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

export const useFilterHospitalServices = (props: {
  urlParams?: IUrlParams;
  page: number;
  limit: number;
  items: any;
}) => {
  const { items, page, limit } = props;
  const filter = items?.filter || {};

  return useQuery({
    queryKey: ["patient-examinations", { items, page, limit }],
    queryFn: async () => {
      const res = await hService_Service.fetch_H_Services({
        page,
        limit,
        // search: items.searchText,
        // fieldName: items.searchedColumn,
        sort: items.sort,
        filter,
      });
      return res;
    },
  });
};

export const useHospitalServiceById = (id: number) => {
  return useQuery({
    queryKey: [`examination-detail`, { id }],
    queryFn: async () => {
      const res = await hService_Service.fetch_H_ServicesById(id);
      return res;
    },
  });
};

export const useCreateHospitalService = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: IHSERVICES) => hService_Service.create_H_Service(data),
    onSuccess: (data) => {
      message.success("Давтан үйлчилгээ бүртгэгдлээ!");
      queryClient.invalidateQueries({ queryKey: [H_SERVICES_CACHE_NAME] });
    },
    onError: (error: any) => {
      message.error(
        error.message || "Давтан үйлчилгээ бүртгэхэд алдаа гарлаа!"
      );
    },
  });
};

export const useUpdateHospitalService = ({
  id,
  data,
}: {
  id: number;
  data?: Partial<IHSERVICES>;
}) => {
  const router = useRouter();

  return useMutation({
    mutationFn: (updatedData: any) => {
      return hService_Service.update_H_Service(id, updatedData);
    },
    onSuccess: () => {
      message.success("Шинжилгээ амжилттай шинэчлэгдлээ!");
      router.push("/admin/examinations");
    },
    onError: (err: any) => {
      console.error("aaa", err);
      message.error(err?.message || "Шинжилгээ засварлахад алдаа гарлаа");
    },
  });
};

export const useDeleteHospitalService = (id: number) => {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: () => {
      return hService_Service.delete_H_Service(id);
    },
    onSuccess: (data) => {
      message.success("Шинжилгээ устгагдлаа");
      queryClient.invalidateQueries({
        queryKey: [H_SERVICES_DETAIL_CACHE_NAME],
      });
      queryClient.invalidateQueries({ queryKey: ["examinations"] });

      if (data) {
        router.push("/admin/examinations");
      }
    },
    onError: (err: any) => {
      message.error(err.message || "Шинжилгээ устгахад алдаа гарлаа!");
    },
  });
};
