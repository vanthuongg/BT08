import axios from "axios";

// Tạo axios instance
const instance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL, // URL backend lấy từ .env
});

// Interceptor cho request
instance.interceptors.request.use(
  (config) => {
    config.headers.Authorization = `Bearer ${localStorage.getItem("access_token")}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor cho response
instance.interceptors.response.use(
  (response) => {
    // Trả về data thay vì cả object response
    if (response && response.data) return response.data;
    return response;
  },
  (error) => {
    // Bắt lỗi từ server và trả về
    if (error?.response?.data) return error.response.data;
    return Promise.reject(error);
  }
);

export default instance;
