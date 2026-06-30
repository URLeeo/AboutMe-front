"use client";

import { create } from "zustand";
import { authApi } from "@/lib/api/auth.api";
import { clearTokens, decodeUser, getAccessToken, setTokens } from "@/lib/auth/token";
import type { AuthUser, LoginRequest, RegisterRequest } from "@/types/auth.types";

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  hydrated: boolean;
  login: (payload: LoginRequest) => Promise<void>;
  register: (payload: RegisterRequest) => Promise<void>;
  logout: () => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  hydrated: false,
  async login(payload) {
    const response = await authApi.login(payload);
    if (!response.data?.accessToken || !response.data.refreshToken) {
      throw new Error(response.message ?? "Login failed");
    }
    setTokens(response.data.accessToken, response.data.refreshToken);
    set({ accessToken: response.data.accessToken, user: decodeUser(response.data.accessToken), hydrated: true });
  },
  async register(payload) {
    await authApi.register(payload);
  },
  logout() {
    clearTokens();
    set({ user: null, accessToken: null, hydrated: true });
  },
  hydrate() {
    const token = getAccessToken();
    set({ accessToken: token, user: token ? decodeUser(token) : null, hydrated: true });
  }
}));
