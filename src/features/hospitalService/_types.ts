export interface IHSERVICES {
  id?: number;
  patientId: number;
  type: TSERVICE_TYPE;
  createdAt?: string;
  updatedAt?: string;
}

export type TSERVICE_TYPE = "firstTime" | "reTime";
