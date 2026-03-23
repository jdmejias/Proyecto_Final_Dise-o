import { UserRole } from '@/types/api';

export const ACCESS_TOKEN_KEY = 'club55_access_token';
export const REFRESH_TOKEN_KEY = 'club55_refresh_token';
export const ROLE_KEY = 'club55_role';

function getCookieValue(name: string) {
  if (typeof document === 'undefined') {
    return null;
  }

  const pattern = new RegExp(`(?:^|; )${name}=([^;]*)`);
  const match = document.cookie.match(pattern);
  return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(name: string, value: string, days = 7) {
  if (typeof document === 'undefined') {
    return;
  }

  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

function deleteCookie(name: string) {
  if (typeof document === 'undefined') {
    return;
  }

  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const [, payload] = token.split('.');
    if (!payload) {
      return null;
    }

    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
    const json = atob(padded);
    return JSON.parse(json) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function roleFromAccessToken(accessToken: string): UserRole {
  const payload = decodeJwtPayload(accessToken);
  const role = payload?.role;
  if (role === 'ADMIN' || role === 'PROVIDER' || role === 'USER55') {
    return role;
  }
  return 'USER55';
}

export function saveClientSession(accessToken: string, refreshToken: string, role?: UserRole) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    window.localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    window.localStorage.setItem(ROLE_KEY, role ?? roleFromAccessToken(accessToken));
  }

  setCookie(ACCESS_TOKEN_KEY, accessToken);
  setCookie(REFRESH_TOKEN_KEY, refreshToken);
  setCookie(ROLE_KEY, role ?? roleFromAccessToken(accessToken));
}

export function clearClientSession() {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
    window.localStorage.removeItem(REFRESH_TOKEN_KEY);
    window.localStorage.removeItem(ROLE_KEY);
  }

  deleteCookie(ACCESS_TOKEN_KEY);
  deleteCookie(REFRESH_TOKEN_KEY);
  deleteCookie(ROLE_KEY);
}

export function getClientAccessToken() {
  if (typeof window !== 'undefined') {
    return window.localStorage.getItem(ACCESS_TOKEN_KEY) ?? getCookieValue(ACCESS_TOKEN_KEY);
  }
  return null;
}

export function getClientRole(): UserRole | null {
  if (typeof window !== 'undefined') {
    const role = window.localStorage.getItem(ROLE_KEY) ?? getCookieValue(ROLE_KEY);
    if (role === 'ADMIN' || role === 'PROVIDER' || role === 'USER55') {
      return role;
    }
  }
  return null;
}
