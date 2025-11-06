import { BASE_URL } from "@/constant/baseUrl";
import { getAccessToken } from "@/utils/auth/authStorage";
import axios from "axios";
export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// tự động gắn Authorization: Bearer <token> nếu có
axiosInstance.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
