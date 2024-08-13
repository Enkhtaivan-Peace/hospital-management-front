import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";
import { CookieName } from "../constants";
import { getSession } from "next-auth/react";
export async function decodeToken(token: string) {
  return jwtDecode(token);
}

export function getAuthToken() {
  return Cookies.get(CookieName.TOKEN);
}

export async function getNextAuthToken() {
  const session: any = await getSession();
  return session?.user?.token;
}
