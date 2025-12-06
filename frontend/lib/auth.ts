import { getCookie, setCookie, deleteCookie } from 'cookies-next';
import { UserRole } from './roles';

export interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role: UserRole;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export const getAccessToken = (): string | null => {
  if (typeof window === 'undefined') {
    return getCookie('accessToken') as string | null;
  }
  return getCookie('accessToken') as string | null;
};

export const getRefreshToken = (): string | null => {
  if (typeof window === 'undefined') {
    return getCookie('refreshToken') as string | null;
  }
  return getCookie('refreshToken') as string | null;
};

export const setTokens = (tokens: AuthTokens): void => {
  setCookie('accessToken', tokens.accessToken, {
    httpOnly: false,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 15 * 60, // 15 minutes
  });
  setCookie('refreshToken', tokens.refreshToken, {
    httpOnly: false,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  });
};

export const clearTokens = (): void => {
  deleteCookie('accessToken');
  deleteCookie('refreshToken');
};

export const isAuthenticated = (): boolean => {
  return !!getAccessToken();
};


