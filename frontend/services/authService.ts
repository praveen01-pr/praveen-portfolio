import api from "./api";
import { ApiResponse, AuthResponse } from "../types";

export const authService = {
  async login(credentials: { username: string; password: string }): Promise<AuthResponse> {
    const res = await api.post<ApiResponse<AuthResponse>>("/auth/login", credentials);
    const data = res.data.data;
    if (typeof window !== "undefined") {
      localStorage.setItem("portfolio_jwt_token", data.token);
      localStorage.setItem("portfolio_admin_user", JSON.stringify(data));
    }
    return data;
  },

  logout(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem("portfolio_jwt_token");
      localStorage.removeItem("portfolio_admin_user");
      window.location.href = "/admin/login";
    }
  },

  getCurrentUser(): AuthResponse | null {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("portfolio_admin_user");
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return null;
        }
      }
    }
    return null;
  },

  isAuthenticated(): boolean {
    if (typeof window !== "undefined") {
      return !!localStorage.getItem("portfolio_jwt_token");
    }
    return false;
  },
};
