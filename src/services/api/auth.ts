import { apiClient } from "./client";
import type { User } from "@/types";

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
  };
}

export const authApi = {
  /**
   * Register a new user
   */
  register: async (data: { name: string; email: string; password?: string; profileImage?: string }) => {
    const response = await apiClient.post<AuthResponse>("/auth/signup", data);
    return response.data.data.user;
  },

  /**
   * Login user
   */
  login: async (data: { email: string; password?: string; rememberMe?: boolean }) => {
    const response = await apiClient.post<AuthResponse>("/auth/login", data);
    return response.data.data.user;
  },

  forgotPassword: async (email: string) => {
    const response = await apiClient.post("/auth/forgot-password", { email });
    return response.data;
  },

  verifyResetCode: async (data: { email: string; code: string }) => {
    const response = await apiClient.post("/auth/verify-reset-code", data);
    return response.data;
  },

  resetPassword: async (data: { email: string; code: string; newPassword: string }) => {
    const response = await apiClient.post("/auth/reset-password", data);
    return response.data;
  },

  /**
   * Get currently logged-in user profile
   */
  me: async () => {
    const response = await apiClient.get<AuthResponse>("/auth/me");
    return response.data.data.user;
  },

  /**
   * Logout user (clears the httpOnly cookie on backend)
   */
  logout: async () => {
    const response = await apiClient.post<{ success: boolean; message: string }>("/auth/logout");
    return response.data;
  },
};
