import { getData } from "@/common/axios/axios.service";
import { generateQuery } from "@/common/fetch/queryGenerator";
import { IDiagnose } from "./_type";
import { fetchApi } from "@/common/fetch/fetchCrud";
import { getSession } from "next-auth/react";
import { getNextAuthToken } from "@/common/auth/token";

export const diagnoseService = {
  fetchDiagnoses: async (payload: TListReq) => {
    // const token = await getNextAuthToken();
    const thePayload = {
      ...payload,
      fieldName: "name",
    };
    const queryParams = generateQuery(thePayload);
    const res = await fetchApi.get<IDiagnose[]>({
      url: "/diagnoses" + queryParams,
    });
    if ("paginate" in res) {
      return res; // Return the response with pagination
    } else {
      return { success: false, message: "Failed to fetch diagnoses." };
    }
  },
};
