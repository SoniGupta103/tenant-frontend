import axios from "axios";
import authService from "../services/authService";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const axiosInstance = axios.create({
  baseURL: `${BASE_URL}/api/v1/`,
  withCredentials: false,
});

// ✅ RELATIVE PATHS ONLY
const noAuthUrls = [
  "tenant/signup/",
  "api/token/",
  "api/token/refresh/",
  "product/",
  "locations/countries/",
  "locations/states/",
  "locations/cities/",
// IMPORTANT: paths must be RELATIVE to baseURL
const noAuthUrls = [
  "/token/",
  "/token/refresh/",
  "/tenants/signup/",
];

axiosInstance.interceptors.request.use(
  (config) => {
    const token = authService.getAccessToken();

    const isNoAuth = noAuthUrls.some((url) =>
      config.url?.startsWith(url)
    );

    if (token && !isNoAuth) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    config.headers["Content-Type"] = "application/json";
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const isNoAuth = noAuthUrls.some((url) =>
      error.config?.url?.startsWith(url)
    );

    // ✅ ONLY logout if token exists AND endpoint is protected
    if (error.response?.status === 401 && !isNoAuth) {
      console.warn("🔐 Token expired → Logging out");
      authService.logout();
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
