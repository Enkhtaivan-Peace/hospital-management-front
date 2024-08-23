export interface IExamination {
  id?: number;
  patientId: number;
  name: string;
  type: "эсийн" | "багажийн" | "лабораторын";
  desc: string;
  givenDate: Date | null;
  createdAt?: string;
}
