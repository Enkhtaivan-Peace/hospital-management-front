export interface INotification {
  id?: number;
  title: string;
  message: string;
  isRead?: boolean;
  isGlobal: boolean;
  adminId?: number | null;
  deletionDate?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}
