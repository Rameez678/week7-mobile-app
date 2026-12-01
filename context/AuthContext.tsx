// Context API: stores the logged-in user so any screen can read it
// without passing props down through every component.
import React, { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export type User = {
  name: string;
  email: string;
};

type AuthContextValue = {
  user: User | null;
  /** Returns an error message, or null on success. */
  login: (email: string, password: string) => string | null;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Demo credentials so the login screen has something real to check against.
export const DEMO_EMAIL = 'student@rameez';
export const DEMO_PASSWORD = 'week7';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      login(email, password) {
        if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
          return 'Incorrect email or password.';
        }
        setUser({ name: 'Rameez', email: 'student@Rameez' });
        return null;
      },
      logout() {
        setUser(null);
      },
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
