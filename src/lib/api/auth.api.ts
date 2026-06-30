import { api } from "@/lib/api/axios";
import type { BaseResponse } from "@/types/common.types";
import type { LoginRequest, RegisterRequest, TokenResponse } from "@/types/auth.types";

export const authApi = {
  async login(payload: LoginRequest) {
    const { data } = await api.post<BaseResponse<TokenResponse>>("/api/Auths/login", payload);
    return data;
  },
  async register(payload: RegisterRequest) {
    const { data } = await api.post<BaseResponse<object>>("/api/Auths/register", payload);
    return data;
  },
  async refreshToken(refreshToken: string) {
    const { data } = await api.post<BaseResponse<TokenResponse>>("/api/Auths/refresh-token", null, { params: { refreshtoken: refreshToken } });
    return data;
  }
};
