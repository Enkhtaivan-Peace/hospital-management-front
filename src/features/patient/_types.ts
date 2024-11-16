import { IDiagnose } from "../diagnose/_type";

export interface IPatient {
  id: number;
  name: string;
  age: number;
  registerNumber: string;
  phone: string | null;
  address: string;
  isUb: boolean;
  gender: boolean;
  desc: string;
  isInControl: boolean;
  visitedDates: string;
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

export interface IPatientDiagnosesResponse {
  patient: IPatient;
  diagnoses: {
    mainDiagnoses: IDiagnose[];
    europeDiagnoses: IDiagnose[];
  };
}

export interface IAddPatientDiagnose {
  patientId: number;
  diagnoseId: number;
}

export interface IAddPatientEuropeDiagnose {
  patientId: number;
  diagnoseEuropeId: number;
}

export type TTanTime = "morning" | "afternoon" | "evening";
export type TDaruulga = "ус" | "шөл" | "зөгийн бал" | "хярам" | "цай" | "бурам";
export interface IPatientTanHistory {
  id: number;
  desc: string;
  tanId: number;
  patientId: number;
  rangeType: "1" | "2";
  tanTime: TTanTime;
  daruulga: TDaruulga;
  beforeFood: boolean;
  createdAt: string;
  updatedAt: string;
  tan: {
    id: number;
    name: string;
  };
}

export interface IPatientTanHistoryGrouped {
  [date: string]: IPatientTanHistory[];
}

export interface ICreatePatientTanHistory {
  tanId: number;
  patientId: number;
  desc: string;
  rangeType: "1" | "2";
  tanTime: TTanTime;
  daruulga: TDaruulga;
  beforeFood: boolean;
}
export interface IPatientDiagnoseHistory {
  id: number;
  desc: string;
  diagnoseId?: number;
  diagnoseEuropeId?: number;
  patientId: number;
  createdAt?: string;
  updatedAt?: string;
  diagnose: {
    id?: number;
    name: string;
  };
  diagnoseEurope: {
    id?: number;
    name: string;
  };
}

export interface ICreatePatientDiagnoseHistory {
  diagnoseId: number;
  diagnoseEuropeId: number;
  patientId: number;
  desc: string;
}
