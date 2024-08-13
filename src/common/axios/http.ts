import axios from "axios";
import { getAuthToken } from "../auth/token";

axios.defaults.withCredentials = true; // cookie - д бга бүх зүйлийг rest service рүү дамжуулах тохиргоо
axios.defaults.baseURL = process.env.NEXT_BACKEND_URL;
// const token = getLocal(Local.TOKEN);
axios.interceptors.request.use(
  async (config) => {
    const token = typeof window !== "undefined" && getAuthToken();
    // const session: any = await getSession();
    if (config.headers && token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axios.interceptors.response.use(
  async (response) => {
    // Do something with the response data
    return response;
  },
  async (error) => {
    // Check if the error status is 401 (Unauthorized)
    console.log("aldaa garlaa");
    if (error.response && error.response.status === 401) {
      // Redirect to the login page
      window.location.href = "/login"; // Replace '/login' with your login page URL
    }

    return await Promise.reject(error);
  }
);

export default axios;
