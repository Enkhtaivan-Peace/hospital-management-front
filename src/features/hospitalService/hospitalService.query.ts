// examination.query.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { hService_Service } from "./hospitalService.service";
import { message } from "antd";
import { IHSERVICES, TSERVICE_TYPE } from "./_types";
import { useRouter } from "next/navigation";
import { IUrlParams } from "@/common/pagination/usePaginate";
import { IDateRange } from "@/app/(admin)/admin/patients/report/newPatient/MonthByMonth";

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

export const useServicesMonthByDays = (payload: {
  date: string;
  type?: TSERVICE_TYPE;
  cacheName: string;
}) => {
  const { date, type, cacheName } = payload;
  return useQuery({
    queryKey: [cacheName, date],
    queryFn: async () => {
      const res = hService_Service.get_H_Services_MonthByDay({ date, type });
      return res;
    },
  });
};

export const useServicesMonthByAge = (payload: {
  min: string;
  max: string;
  type: TSERVICE_TYPE;
  cacheName: string;
}) => {
  const { min, max, type, cacheName } = payload;
  return useQuery({
    queryKey: [cacheName, min, max],
    queryFn: async () => {
      const res = hService_Service.getH_Services_MonthByAge({
        min,
        max,
        type,
      });
      return res;
    },
    enabled: !!min && !!max,
  });
};

export const useServicesMonthByMonth = (payload: {
  type: TSERVICE_TYPE;
  cacheName: string;
  dateRange: IDateRange;
}) => {
  const { type, cacheName, dateRange } = payload;
  return useQuery({
    queryKey: [cacheName, dateRange],
    queryFn: () =>
      hService_Service.getServicesMonthByMonth({
        min: dateRange.minDate || "2023-01-01",
        max: dateRange.maxDate || "2024-10-01",
        type,
      }),
    enabled: !!dateRange.minDate && !!dateRange.maxDate,
  });
};
