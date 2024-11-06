export interface IManage {
  id: number;
  isAccept: boolean;
  isWarning: boolean;
  bankAccount: string;
  paymentAmount: number;
  paymentMonth: number;
  desc: string;
  createdAt?: string;
  updatedAt?: string;
  deletionDate?: string | null;
}
