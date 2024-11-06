import { TRole } from "@/features/admin/_types";
import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role?: TRole; // Add role property
      token?: string | null;
    };
  }

  interface User {
    role?: string; // Add role property
    token?: string; // Add token if necessary
  }
}
