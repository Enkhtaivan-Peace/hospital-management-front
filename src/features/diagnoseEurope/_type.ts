import { IPatient } from "../patient/_types";

export interface IDiagnose {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}
interface IPaginate {
  total: number;
  pageCount: number;
  start: number;
  end: number;
  limit: number;
  nextPage: number;
  prevPage: number;
}

export interface IDiagnoseDetailPatientsRes {
  message: string;
  data: {
    diagnose: IDiagnose;
    patients: {
      data: IPatient[];
      paginate: IPaginate;
    };
  };
}
