import type { AuthUser } from "@/types/auth.types";

const ACCESS_TOKEN_KEY = "aboutme.accessToken";
const REFRESH_TOKEN_KEY = "aboutme.refreshToken";

export function getAccessToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function setTokens(accessToken: string, refreshToken: string) {
  window.localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  window.localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
}

export function clearTokens() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  window.localStorage.removeItem(REFRESH_TOKEN_KEY);
}

function readClaim(payload: Record<string, unknown>, key: string) {
  return typeof payload[key] === "string" ? payload[key] : "";
}

export function decodeUser(token: string): AuthUser | null {
  try {
    const payload = JSON.parse(atob(token.split(".")[1])) as Record<string, unknown>;
    const roleClaim = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";
    const rolesValue = payload[roleClaim];
    return {
      id: readClaim(payload, "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"),
      name: readClaim(payload, "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"),
      surname: readClaim(payload, "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/surname"),
      email: readClaim(payload, "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"),
      roles: Array.isArray(rolesValue) ? rolesValue.filter((role): role is string => typeof role === "string") : typeof rolesValue === "string" ? [rolesValue] : []
    };
  } catch {
    return null;
  }
}
