export interface IAdmin {
  id: number;
  name: string;
  email: string;
  role: TRole;
  createdAt: Date | null;
  updatedAt?: Date | string;
  deletionDate?: Date | null;
}

export type TRole = "super-admin" | "crud" | "writer" | "editor" | "observer";
