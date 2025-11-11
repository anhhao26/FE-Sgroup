import axios from "axios";
import { API_URL } from "@/shared/config"; // Dùng file config

// Tạo instance axios mới
const api = axios.create({
  baseURL: API_URL, // Dùng URL từ config
  withCredentials: true,
});

// Interceptor 1: Gửi request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor 2: Xử lý response
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Chỉ xử lý lỗi 401 và đảm bảo đây không phải là request thử lại
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // Đánh dấu đây là request thử lại

      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken) {
        // Nếu không có refreshToken, xóa storage và chuyển hướng
        console.error("Không có refresh token, đang đăng xuất.");
        localStorage.clear();
        window.location.href = "/SGroup-Frontend-Expertise-/login";
        return Promise.reject(error);
      }

      try {
        // Gửi refreshToken đến backend để lấy accessToken mới
        // (Khớp với backend đã refactor)
        const renewResponse = await axios.post(`${API_URL}/auth/refreshToken`, {
          refreshToken: refreshToken,
        });

        const newAccessToken = renewResponse.data.accessToken;
        localStorage.setItem("accessToken", newAccessToken);

        // Cập nhật header và thử lại request gốc
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api.request(originalRequest);
      } catch (refreshError) {
        // Nếu refresh token thất bại (hết hạn, không hợp lệ)
        console.error("Refresh token thất bại!", refreshError);
        localStorage.clear();
        window.location.href = "/SGroup-Frontend-Expertise-/login";
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export default api;