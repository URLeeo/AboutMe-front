export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  surname?: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface TokenResponse {
  accessToken: string;
  accessTokenExpiration: number;
  refreshToken: string;
  refreshTokenExpiration: number;
}

export interface AuthUser {
  id: string;
  name: string;
  surname?: string;
  email: string;
  roles: string[];
}
