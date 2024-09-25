export interface IHSERVICES {
  id?: number;
  patientId: number;
  type: "firstTime" | "reTime";
  createdAt?: string;
  updatedAt?: string;
}
