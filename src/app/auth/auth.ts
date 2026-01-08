// Auth utilities for FitForge

export type AuthUser = {
  id: number;
  name: string;
  email: string;
};

export type Session = {
  token: string;
  user: AuthUser;
};

const STORAGE_KEY = 'fitforge_session';

export function getSession(): Session | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: Session): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(STORAGE_KEY);
}

// Demo login for testing without backend
export function loginLocal(payload: { email: string; password: string }): Session {
  // For demo purposes - validates any email/password combination
  const session: Session = {
    token: 'demo_token_' + Date.now(),
    user: {
      id: 1,
      name: payload.email.split('@')[0],
      email: payload.email,
    },
  };
  saveSession(session);
  return session;
}

export function registerLocal(payload: { name: string; email: string; password: string }): void {
  // Store registered user in localStorage for demo
  const users = JSON.parse(localStorage.getItem('fitforge_users') || '[]');
  users.push({ name: payload.name, email: payload.email, password: payload.password });
  localStorage.setItem('fitforge_users', JSON.stringify(users));
}
