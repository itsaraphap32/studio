"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { User } from '@/lib/data';
import { users } from '@/lib/data';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string) => void;
  logout: () => void;
  register: (name: string, email: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const login = (email: string) => {
    setLoading(true);
    setTimeout(() => {
      // Simulate finding a user. In a real app, this would be an API call.
      const foundUser = Object.values(users).find(u => u.email === email);
      setUser(foundUser || users['mock-user-id']);
      setLoading(false);
    }, 500);
  };

  const logout = () => {
    setUser(null);
  };

  const register = (name: string, email: string) => {
    setLoading(true);
    setTimeout(() => {
        const newUser: User = { uid: `new-user-${Date.now()}`, name, email, completedCourses: [] };
        // In a real app, you'd save this to your backend. Here we just set it as the current user.
        setUser(newUser);
        setLoading(false);
    }, 500);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
