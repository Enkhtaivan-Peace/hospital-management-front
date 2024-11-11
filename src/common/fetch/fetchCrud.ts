import { getNextAuthToken } from "../auth/token";
import { signOut } from "next-auth/react";

type ApiError<T> = {
  success: boolean;
  message: string;
  statusCode?: number;
  data?: T;
};

type TFetchCrud = {
  url: string;
  token?: string;
  cacheName?: string;
};

type TFetchAction<T> = {
  data?: T;
} & TFetchCrud;

export type TError<T> = Partial<T> & ApiError<T>;

const BACKEND_URL =
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_BACKEND_URL
    : process.env.NEXT_BACKEND_PROD_URL;
const { signal } = new AbortController();
class Fetch {
  private readonly BASE_URL: string;
  constructor(baseUrl?: string) {
    this.BASE_URL = baseUrl ?? BACKEND_URL!;
  }

  private async handleResponse<T>(
    response: Response
  ): Promise<TRes<T> | TError<T>> {
    if (!response.ok) {
      let errorData: TError<T> = await response.json();
      console.error(errorData.message || "ямар нэгэн алдаа гарлаа");
      if (errorData.statusCode === 401) {
        signOut();
      }
      let message: string = errorData.message || "";
      if (errorData.statusCode === 404) {
        errorData.message = "хоосон байна";
      }
      throw new Error(errorData.message || "An error occurred");
      // return errorData;
    }
    const responseData: TRes<T> = await response.json();
    return responseData;
  }

  public async calcHeaders({ token, cacheName }: Partial<TFetchCrud>) {
    const headers = new Headers();
    const tokend = await getNextAuthToken();
    headers.append("Content-Type", "application/json");
    tokend && headers.append("Authorization", `Bearer ${tokend}`);
    if (cacheName) {
      const next: any = {
        tags: [`${cacheName}`],
      };
      headers.append("next", next);
    }
    headers.append("cache", "force-cache");

    return headers;
  }

  public async get<T>({
    url,
    token,
    cacheName,
  }: TFetchCrud): Promise<TRes<T> | TError<T>> {
    const headers = await this.calcHeaders({ token, cacheName });
    const response = await fetch(this.BASE_URL + url, {
      method: "GET",
      headers,
      signal,
    });

    const res = await this.handleResponse<T>(response);

    return res;
  }

  public async post<T>({
    url,
    data,
    token,
    cacheName,
  }: TFetchAction<T>): Promise<TRes<T> | TError<T>> {
    const headers = await this.calcHeaders({ token, cacheName });
    const response = await fetch(this.BASE_URL + url, {
      method: "POST",
      headers,
      body: JSON.stringify(data),
      signal,
    });
    return await this.handleResponse<T>(response);
  }

  public async put<T>({
    url,
    data,
    token,
  }: TFetchAction<T>): Promise<TRes<T> | TError<T>> {
    const headers = await this.calcHeaders({ token });
    const response = await fetch(`${this.BASE_URL}${url}`, {
      method: "PUT",
      headers,
      body: JSON.stringify(data),
      signal,
    });
    return await this.handleResponse<T>(response);
  }

  public async delete<T>({
    url,
    token,
    cacheName,
    data,
  }: TFetchAction<T>): Promise<TRes<T> | TError<T>> {
    const headers = await this.calcHeaders({ token, cacheName });
    const response = await fetch(`${this.BASE_URL}${url}`, {
      method: "DELETE",
      headers,
      body: data ? JSON.stringify(data) : undefined,
      signal,
    });
    return await this.handleResponse<T>(response);
  }
}

export const fetchApi = new Fetch();
