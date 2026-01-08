import React, { createContext, useContext, useMemo, useState } from 'react';
import { AuthUser, clearSession, getSession, saveSession, loginLocal, registerLocal } from './auth';
import { authApi } from '../api/client';

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  loading: boolean;
  login: (payload: { email: string; password: string }) => Promise<void>;
  register: (payload: { name: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
};

const AuthCtx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const existing = getSession();
  const [token, setToken] = useState<string | null>(existing?.token ?? null);
  const [user, setUser] = useState<AuthUser | null>(existing?.user ?? null);
  const [loading, setLoading] = useState(false);

  const value = useMemo<AuthState>(() => {
    return {
      token,
      user,
      loading,
      login: async ({ email, password }) => {
        setLoading(true);
        try {
          // Try backend first
          const response = await authApi.login(email, password);
          if (response.success && response.data) {
            const session = {
              token: response.data.token,
              user: {
                id: response.data.userId,
                name: response.data.name,
                email: response.data.email,
              },
            };
            saveSession(session);
            setToken(session.token);
            setUser(session.user);
          }
        } catch (err) {
          // Fallback to local demo login if backend not available
          console.log('Backend not available, using demo login');
          const session = loginLocal({ email, password });
          setToken(session.token);
          setUser(session.user);
        } finally {
          setLoading(false);
        }
      },
      register: async ({ name, email, password }) => {
        setLoading(true);
        try {
          // Try backend first
          const response = await authApi.register(name, email, password);
          if (response.success && response.data) {
            const session = {
              token: response.data.token,
              user: {
                id: response.data.userId,
                name: response.data.name,
                email: response.data.email,
              },
            };
            saveSession(session);
            setToken(session.token);
            setUser(session.user);
          }
        } catch (err) {
          // Fallback to local demo registration
          console.log('Backend not available, using demo registration');
          registerLocal({ name, email, password });
          const session = loginLocal({ email, password });
          setToken(session.token);
          setUser(session.user);
        } finally {
          setLoading(false);
        }
      },
      logout: () => {
        clearSession();
        setToken(null);
        setUser(null);
      },
    };
  }, [token, user, loading]);

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
