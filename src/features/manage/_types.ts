export interface IManage {
  id: number;
  isAccept: boolean;
  isWarning: boolean;
  bankAccount: string;
  paymentAmount: number;
  paymentMonth: number;
  delayTime: number;
  desc: string;
  createdAt?: string;
  updatedAt?: string;
  deletionDate?: string | null;
}
