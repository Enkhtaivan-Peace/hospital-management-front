export interface IDiagnose {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface IPatient {
  id: number;
  name: string;
  registerNumber: string;
  address: string;
  isUb: boolean;
  gender: boolean;
  desc: string;
  isInControl: boolean;
  createdAt: string;
  updatedAt: string;
  deletionDate: string | null;
  diagnoses: IDiagnose[];
  europeDiagnoses: {
    id: number;
    name: string;
    description: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
    PatientEuropeDiagnose: {
      patientId: number;
      diagnoseEuropeId: number;
      createdAt: string;
      updatedAt: string;
      deletedAt: string | null;
    };
  }[];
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
