import { create } from 'zustand';
import { clearClientSession, getClientAccessToken, getClientRole, saveClientSession } from '@/lib/session';
import { UserRole } from '@/types/api';

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  role: UserRole | null;
  setSession: (session: { accessToken: string; refreshToken: string; role: UserRole }) => void;
  clearSession: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: getClientAccessToken(),
  refreshToken: null,
  role: getClientRole(),
  setSession: (session) => {
    saveClientSession(session.accessToken, session.refreshToken, session.role);
    set({
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      role: session.role,
    });
  },
  clearSession: () => {
    clearClientSession();
    set({ accessToken: null, refreshToken: null, role: null });
  },
}));
