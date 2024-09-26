import { Dayjs } from "dayjs";

export interface IHSERVICES {
  id?: number;
  patientId: number;
  type: TSERVICE_TYPE;
  createdAt?: string | Dayjs;
  updatedAt?: string | Dayjs;
}

export type TSERVICE_TYPE = "firstTime" | "reTime";
